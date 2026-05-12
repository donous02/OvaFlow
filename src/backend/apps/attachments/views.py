from rest_framework import filters, viewsets

from apps.attachments.models import Attachment
from apps.attachments.serializers import AttachmentSerializer
from apps.audit.services import record_audit_event
from apps.authentication.permissions import RelatedTicketAccessPermission
from apps.tickets.tasks import notify_ticket_change, process_ticket_attachment


class AttachmentViewSet(viewsets.ModelViewSet):
    serializer_class = AttachmentSerializer
    permission_classes = [RelatedTicketAccessPermission]
    filter_backends = [filters.OrderingFilter]
    ordering_fields = ["created_at", "file_name", "size_bytes"]

    def get_queryset(self):
        queryset = Attachment.objects.select_related("ticket", "uploaded_by")
        ticket_id = self.request.query_params.get("ticket")
        if ticket_id:
            queryset = queryset.filter(ticket_id=ticket_id)
        return queryset

    def perform_create(self, serializer):
        attachment = serializer.save(uploaded_by=self.request.user)
        self.check_object_permissions(self.request, attachment.ticket)
        record_audit_event(
            action="attachment.created",
            entity_type="attachment",
            entity_id=str(attachment.id),
            actor=self.request.user,
            metadata={"ticket_id": str(attachment.ticket_id), "file_name": attachment.file_name},
        )
        process_result = process_ticket_attachment.delay(str(attachment.ticket_id), str(attachment.id))
        notify_result = notify_ticket_change.delay(str(attachment.ticket_id), "attachment_created")
        record_audit_event(
            action="attachment.async_queued",
            entity_type="attachment",
            entity_id=str(attachment.id),
            actor=self.request.user,
            metadata={
                "ticket_id": str(attachment.ticket_id),
                "process_task_id": process_result.id,
                "notify_task_id": notify_result.id,
            },
        )
