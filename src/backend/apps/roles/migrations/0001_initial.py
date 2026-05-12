# Generated for OvaFlow Phase 1.

import uuid

from django.db import migrations, models


def seed_roles(apps, schema_editor):
    role_model = apps.get_model("roles", "Role")
    roles = [
        ("admin", "Admin", "Full platform administration"),
        ("support_agent", "Support Agent", "Ticket triage and resolution"),
        ("requester", "Requester", "Creates and tracks own tickets"),
        ("auditor", "Auditor", "Read-only audit and reporting access"),
    ]
    for code, name, description in roles:
        role_model.objects.get_or_create(
            code=code,
            defaults={"name": name, "description": description},
        )


class Migration(migrations.Migration):
    initial = True

    dependencies = []

    operations = [
        migrations.CreateModel(
            name="Role",
            fields=[
                ("id", models.UUIDField(default=uuid.uuid4, editable=False, primary_key=True, serialize=False)),
                ("code", models.CharField(choices=[("admin", "Admin"), ("support_agent", "Support Agent"), ("requester", "Requester"), ("auditor", "Auditor")], max_length=50, unique=True)),
                ("name", models.CharField(max_length=120)),
                ("description", models.TextField(blank=True)),
                ("is_active", models.BooleanField(default=True)),
                ("created_at", models.DateTimeField(auto_now_add=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
            ],
            options={"ordering": ["code"]},
        ),
        migrations.RunPython(seed_roles, migrations.RunPython.noop),
    ]

