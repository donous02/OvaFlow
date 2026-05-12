from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from apps.users.models import User


@admin.register(User)
class OvaFlowUserAdmin(UserAdmin):
    fieldsets = UserAdmin.fieldsets + (
        ("OvaFlow profile", {"fields": ("role", "job_title", "department", "is_deleted")}),
    )
    list_display = ("username", "email", "role", "is_staff", "is_active")
    list_filter = ("role", "is_staff", "is_active", "is_deleted")

