from rest_framework import serializers

from apps.attachments.models import Attachment
from apps.tickets.models import Ticket


class AttachmentSerializer(serializers.ModelSerializer):
    uploaded_by = serializers.StringRelatedField(read_only=True)
    ticket_id = serializers.PrimaryKeyRelatedField(
        source="ticket",
        queryset=Ticket.objects.all(),
        write_only=True,
    )

    class Meta:
        model = Attachment
        fields = (
            "id",
            "ticket_id",
            "ticket",
            "uploaded_by",
            "file_name",
            "content_type",
            "size_bytes",
            "storage_key",
            "created_at",
        )
        read_only_fields = ("id", "ticket", "uploaded_by", "created_at")

