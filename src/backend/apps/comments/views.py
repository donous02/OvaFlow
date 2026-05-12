from rest_framework import filters, viewsets

from apps.audit.services import record_audit_event
from apps.authentication.permissions import RelatedTicketAccessPermission
from apps.comments.models import Comment
from apps.comments.serializers import CommentSerializer
from apps.tickets.tasks import notify_ticket_change, process_ticket_comment


class CommentViewSet(viewsets.ModelViewSet):
    serializer_class = CommentSerializer
    permission_classes = [RelatedTicketAccessPermission]
    filter_backends = [filters.OrderingFilter]
    ordering_fields = ["created_at", "updated_at"]

    def get_queryset(self):
        queryset = Comment.objects.select_related("ticket", "author")
        ticket_id = self.request.query_params.get("ticket")
        if ticket_id:
            queryset = queryset.filter(ticket_id=ticket_id)
        return queryset

    def perform_create(self, serializer):
        comment = serializer.save(author=self.request.user)
        self.check_object_permissions(self.request, comment.ticket)
        record_audit_event(
            action="comment.created",
            entity_type="comment",
            entity_id=str(comment.id),
            actor=self.request.user,
            metadata={"ticket_id": str(comment.ticket_id)},
        )
        process_result = process_ticket_comment.delay(str(comment.ticket_id), str(comment.id))
        notify_result = notify_ticket_change.delay(str(comment.ticket_id), "comment_created")
        record_audit_event(
            action="comment.async_queued",
            entity_type="comment",
            entity_id=str(comment.id),
            actor=self.request.user,
            metadata={
                "ticket_id": str(comment.ticket_id),
                "process_task_id": process_result.id,
                "notify_task_id": notify_result.id,
            },
        )
