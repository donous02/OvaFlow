from django.contrib import admin

from apps.tickets.models import Ticket, TicketHistory


@admin.register(Ticket)
class TicketAdmin(admin.ModelAdmin):
    list_display = ("title", "status", "priority", "impact", "urgency", "requester", "assignee", "created_at")
    list_filter = ("status", "priority", "impact", "urgency")
    search_fields = ("title", "description")
    autocomplete_fields = ("requester", "assignee")
    readonly_fields = ("created_at", "updated_at")


@admin.register(TicketHistory)
class TicketHistoryAdmin(admin.ModelAdmin):
    list_display = ("ticket", "event_type", "actor", "from_value", "to_value", "created_at")
    list_filter = ("event_type",)
    search_fields = ("ticket__title", "metadata")
    autocomplete_fields = ("ticket", "actor")
    readonly_fields = ("created_at",)
