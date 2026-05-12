from rest_framework import serializers

from apps.comments.models import Comment
from apps.tickets.models import Ticket


class CommentSerializer(serializers.ModelSerializer):
    author = serializers.StringRelatedField(read_only=True)
    ticket_id = serializers.PrimaryKeyRelatedField(
        source="ticket",
        queryset=Ticket.objects.all(),
        write_only=True,
    )

    class Meta:
        model = Comment
        fields = (
            "id",
            "ticket_id",
            "ticket",
            "author",
            "body",
            "is_internal",
            "created_at",
            "updated_at",
        )
        read_only_fields = ("id", "ticket", "author", "created_at", "updated_at")

