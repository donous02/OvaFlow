import uuid

from django.db import models


class Role(models.Model):
    class RoleCode(models.TextChoices):
        ADMIN = "admin", "Admin"
        SUPPORT_AGENT = "support_agent", "Support Agent"
        REQUESTER = "requester", "Requester"
        AUDITOR = "auditor", "Auditor"

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    code = models.CharField(max_length=50, choices=RoleCode.choices, unique=True)
    name = models.CharField(max_length=120)
    description = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["code"]

    def __str__(self) -> str:
        return self.name

