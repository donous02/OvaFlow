from django.contrib import admin

from apps.audit.models import AsyncTaskLog, AuditEvent


@admin.register(AuditEvent)
class AuditEventAdmin(admin.ModelAdmin):
    list_display = ("action", "entity_type", "entity_id", "actor", "created_at")
    list_filter = ("action", "entity_type")
    search_fields = ("action", "entity_type", "entity_id")
    readonly_fields = ("created_at",)


@admin.register(AsyncTaskLog)
class AsyncTaskLogAdmin(admin.ModelAdmin):
    list_display = ("task_name", "task_id", "status", "entity_type", "entity_id", "created_at")
    list_filter = ("status", "task_name", "entity_type")
    search_fields = ("task_name", "task_id", "entity_type", "entity_id")
    readonly_fields = ("created_at", "updated_at")
