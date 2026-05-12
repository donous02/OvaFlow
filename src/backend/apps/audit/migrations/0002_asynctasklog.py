# Generated for OvaFlow Phase 6.

import uuid

from django.db import migrations, models


class Migration(migrations.Migration):
    dependencies = [
        ("audit", "0001_initial"),
    ]

    operations = [
        migrations.CreateModel(
            name="AsyncTaskLog",
            fields=[
                ("id", models.UUIDField(default=uuid.uuid4, editable=False, primary_key=True, serialize=False)),
                ("task_name", models.CharField(db_index=True, max_length=180)),
                ("task_id", models.CharField(blank=True, db_index=True, max_length=255)),
                ("status", models.CharField(choices=[("queued", "Queued"), ("started", "Started"), ("success", "Success"), ("failed", "Failed")], db_index=True, default="queued", max_length=30)),
                ("entity_type", models.CharField(blank=True, db_index=True, max_length=120)),
                ("entity_id", models.CharField(blank=True, max_length=120)),
                ("payload", models.JSONField(blank=True, default=dict)),
                ("result", models.JSONField(blank=True, default=dict)),
                ("error", models.TextField(blank=True)),
                ("created_at", models.DateTimeField(auto_now_add=True, db_index=True)),
                ("updated_at", models.DateTimeField(auto_now=True)),
            ],
            options={"ordering": ["-created_at"]},
        ),
    ]
