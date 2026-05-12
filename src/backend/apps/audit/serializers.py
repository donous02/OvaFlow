from rest_framework import serializers

from apps.audit.models import AsyncTaskLog, AuditEvent


class AuditEventSerializer(serializers.ModelSerializer):
    actor = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = AuditEvent
        fields = (
            "id",
            "actor",
            "action",
            "entity_type",
            "entity_id",
            "metadata",
            "created_at",
        )
        read_only_fields = fields


class AsyncTaskLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = AsyncTaskLog
        fields = (
            "id",
            "task_name",
            "task_id",
            "status",
            "entity_type",
            "entity_id",
            "payload",
            "result",
            "error",
            "created_at",
            "updated_at",
        )
        read_only_fields = fields
