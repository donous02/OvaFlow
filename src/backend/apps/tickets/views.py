from django.db.models import Count, Q
from django.utils import timezone
from rest_framework import decorators, filters, response, viewsets

from apps.audit.services import record_audit_event
from apps.authentication.permissions import TicketAccessPermission, user_role_code
from apps.tickets.models import Ticket, TicketHistory
from apps.tickets.serializers import TicketSerializer, TicketSummarySerializer
from apps.tickets.tasks import notify_ticket_change, process_new_ticket


class TicketViewSet(viewsets.ModelViewSet):
    serializer_class = TicketSerializer
    permission_classes = [TicketAccessPermission]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ["title", "description"]
    ordering_fields = ["created_at", "updated_at", "priority", "status"]

    def get_queryset(self):
        queryset = Ticket.objects.select_related("requester", "assignee").prefetch_related(
            "comments",
            "attachments",
            "history_events",
        )
        status_value = self.request.query_params.get("status")
        priority = self.request.query_params.get("priority")
        assignee_id = self.request.query_params.get("assignee")
        created_from = self.request.query_params.get("created_from")
        created_to = self.request.query_params.get("created_to")

        if user_role_code(self.request.user) == "requester":
            queryset = queryset.filter(requester=self.request.user)

        if status_value:
            queryset = queryset.filter(status=status_value)
        if priority:
            queryset = queryset.filter(priority=priority)
        if assignee_id:
            queryset = queryset.filter(assignee_id=assignee_id)
        if created_from:
            queryset = queryset.filter(created_at__date__gte=created_from)
        if created_to:
            queryset = queryset.filter(created_at__date__lte=created_to)

        return queryset

    def perform_create(self, serializer):
        ticket = serializer.save(requester=self.request.user)
        TicketHistory.objects.create(
            ticket=ticket,
            actor=self.request.user,
            event_type=TicketHistory.EventType.CREATED,
            metadata={"title": ticket.title, "priority": ticket.priority},
        )
        record_audit_event(
            action="ticket.created",
            entity_type="ticket",
            entity_id=str(ticket.id),
            actor=self.request.user,
            metadata={"title": ticket.title, "priority": ticket.priority},
        )
        process_result = process_new_ticket.delay(str(ticket.id))
        notify_result = notify_ticket_change.delay(str(ticket.id), "created")
        record_audit_event(
            action="ticket.async_queued",
            entity_type="ticket",
            entity_id=str(ticket.id),
            actor=self.request.user,
            metadata={
                "process_task_id": process_result.id,
                "notify_task_id": notify_result.id,
            },
        )

    def perform_update(self, serializer):
        previous = self.get_object()
        previous_status = previous.status
        previous_priority = previous.priority
        previous_assignee_id = previous.assignee_id
        ticket = serializer.save()
        event_type = TicketHistory.EventType.UPDATED
        from_value = ""
        to_value = ""

        if previous_status != ticket.status:
            event_type = TicketHistory.EventType.STATUS_CHANGED
            from_value = previous_status
            to_value = ticket.status
        elif previous_priority != ticket.priority:
            event_type = TicketHistory.EventType.PRIORITY_CHANGED
            from_value = previous_priority
            to_value = ticket.priority
        elif previous_assignee_id != ticket.assignee_id:
            event_type = TicketHistory.EventType.ASSIGNED
            from_value = str(previous_assignee_id or "")
            to_value = str(ticket.assignee_id or "")

        TicketHistory.objects.create(
            ticket=ticket,
            actor=self.request.user,
            event_type=event_type,
            from_value=from_value,
            to_value=to_value,
            metadata={"status": ticket.status, "priority": ticket.priority},
        )
        record_audit_event(
            action="ticket.updated",
            entity_type="ticket",
            entity_id=str(ticket.id),
            actor=self.request.user,
            metadata={"status": ticket.status, "priority": ticket.priority},
        )
        notify_result = notify_ticket_change.delay(str(ticket.id), "updated")
        record_audit_event(
            action="ticket.async_queued",
            entity_type="ticket",
            entity_id=str(ticket.id),
            actor=self.request.user,
            metadata={"notify_task_id": notify_result.id},
        )

    @decorators.action(detail=False, methods=["get"], url_path="summary")
    def summary(self, request):
        data = Ticket.objects.aggregate(
            total=Count("id"),
            open=Count("id", filter=Q(status=Ticket.Status.OPEN)),
            in_progress=Count("id", filter=Q(status=Ticket.Status.IN_PROGRESS)),
            resolved=Count("id", filter=Q(status=Ticket.Status.RESOLVED)),
            closed=Count("id", filter=Q(status=Ticket.Status.CLOSED)),
            critical=Count("id", filter=Q(priority=Ticket.Priority.CRITICAL)),
            high=Count("id", filter=Q(priority=Ticket.Priority.HIGH)),
            sla_at_risk=Count(
                "id",
                filter=Q(sla_due_at__lte=timezone.now(), status__in=[Ticket.Status.OPEN, Ticket.Status.IN_PROGRESS]),
            ),
        )
        serializer = TicketSummarySerializer(data)
        return response.Response(serializer.data)
