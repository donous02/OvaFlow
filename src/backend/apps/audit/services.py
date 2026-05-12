from typing import Any

from django.contrib.auth import get_user_model

from apps.audit.models import AuditEvent

User = get_user_model()


def record_audit_event(
    *,
    action: str,
    entity_type: str,
    entity_id: str = "",
    actor: User | None = None,
    metadata: dict[str, Any] | None = None,
) -> AuditEvent:
    return AuditEvent.objects.create(
        actor=actor if actor and actor.is_authenticated else None,
        action=action,
        entity_type=entity_type,
        entity_id=entity_id,
        metadata=metadata or {},
    )

