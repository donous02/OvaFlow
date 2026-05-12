from rest_framework import serializers
from drf_spectacular.utils import extend_schema_field

from apps.attachments.serializers import AttachmentSerializer
from apps.comments.serializers import CommentSerializer
from apps.tickets.models import Ticket, TicketHistory
from apps.users.models import User


class TicketHistorySerializer(serializers.ModelSerializer):
    actor = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = TicketHistory
        fields = (
            "id",
            "event_type",
            "from_value",
            "to_value",
            "metadata",
            "actor",
            "created_at",
        )
        read_only_fields = fields


class TicketSerializer(serializers.ModelSerializer):
    requester = serializers.StringRelatedField(read_only=True)
    requester_id = serializers.UUIDField(source="requester.id", read_only=True)
    assignee = serializers.StringRelatedField(read_only=True)
    assignee_id = serializers.PrimaryKeyRelatedField(
        source="assignee",
        queryset=User.objects.all(),
        required=False,
        allow_null=True,
    )
    comments = CommentSerializer(many=True, read_only=True)
    attachments = AttachmentSerializer(many=True, read_only=True)
    history_events = serializers.SerializerMethodField()

    class Meta:
        model = Ticket
        fields = (
            "id",
            "title",
            "description",
            "status",
            "priority",
            "impact",
            "urgency",
            "requester",
            "requester_id",
            "assignee",
            "assignee_id",
            "comments",
            "attachments",
            "history_events",
            "sla_due_at",
            "first_response_at",
            "resolved_at",
            "created_at",
            "updated_at",
            "closed_at",
        )
        read_only_fields = (
            "id",
            "requester",
            "requester_id",
            "history_events",
            "created_at",
            "updated_at",
        )

    @extend_schema_field(TicketHistorySerializer(many=True))
    def get_history_events(self, obj: Ticket) -> list[dict[str, object]]:
        return TicketHistorySerializer(obj.history_events.all()[:20], many=True).data


class TicketSummarySerializer(serializers.Serializer):
    total = serializers.IntegerField()
    open = serializers.IntegerField()
    in_progress = serializers.IntegerField()
    resolved = serializers.IntegerField()
    closed = serializers.IntegerField()
    critical = serializers.IntegerField()
    high = serializers.IntegerField()
    sla_at_risk = serializers.IntegerField()
