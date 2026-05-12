from rest_framework import filters, viewsets

from apps.audit.models import AsyncTaskLog, AuditEvent
from apps.audit.serializers import AsyncTaskLogSerializer, AuditEventSerializer
from apps.authentication.permissions import IsAuditorSupportOrAdminReadOnly


class AuditEventViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = AuditEventSerializer
    permission_classes = [IsAuditorSupportOrAdminReadOnly]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ["action", "entity_type", "entity_id"]
    ordering_fields = ["created_at", "action", "entity_type"]

    def get_queryset(self):
        queryset = AuditEvent.objects.select_related("actor")
        action = self.request.query_params.get("action")
        entity_type = self.request.query_params.get("entity_type")

        if action:
            queryset = queryset.filter(action=action)
        if entity_type:
            queryset = queryset.filter(entity_type=entity_type)

        return queryset


class AsyncTaskLogViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = AsyncTaskLogSerializer
    permission_classes = [IsAuditorSupportOrAdminReadOnly]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ["task_name", "task_id", "entity_type", "entity_id"]
    ordering_fields = ["created_at", "updated_at", "status", "task_name"]

    def get_queryset(self):
        queryset = AsyncTaskLog.objects.all()
        status_value = self.request.query_params.get("status")
        task_name = self.request.query_params.get("task_name")
        entity_type = self.request.query_params.get("entity_type")

        if status_value:
            queryset = queryset.filter(status=status_value)
        if task_name:
            queryset = queryset.filter(task_name=task_name)
        if entity_type:
            queryset = queryset.filter(entity_type=entity_type)

        return queryset
