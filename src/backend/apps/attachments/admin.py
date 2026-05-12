from django.contrib import admin

from apps.attachments.models import Attachment


@admin.register(Attachment)
class AttachmentAdmin(admin.ModelAdmin):
    list_display = ("file_name", "ticket", "uploaded_by", "size_bytes", "created_at")
    search_fields = ("file_name", "ticket__title")
    autocomplete_fields = ("ticket", "uploaded_by")

