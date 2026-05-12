# OvaFlow Database Schema

## Fuente de Verdad

Durante las primeras fases, Django migrations son la fuente operativa del modelo transaccional.

Conexion local desde herramientas externas:

```text
Host: localhost
Port: 15432
Database: ovaflow
Username: ovaflow
Password: ovaflow_local_password
```

Los scripts SQL en `src/database/DEVDB` documentan y preparan objetos especializados:

- extensiones PostgreSQL
- seeds
- indices avanzados
- objetos AI/RAG
- funciones, triggers y vistas futuras

## Modelo Transaccional Actual

Entidades principales:

- `users_user`: usuario custom de OvaFlow.
- `roles_role`: rol funcional del usuario.
- `tickets_ticket`: ticket o incidente principal.
- `tickets_tickethistory`: historial operacional del ticket.
- `comments_comment`: comentarios del ticket.
- `attachments_attachment`: metadatos de adjuntos.
- `notifications_notification`: notificaciones pendientes o enviadas.
- `audit_auditevent`: auditoria tecnica de acciones.

## Ticket

Campos operativos principales:

- `status`
- `priority`
- `impact`
- `urgency`
- `requester_id`
- `assignee_id`
- `sla_due_at`
- `first_response_at`
- `resolved_at`
- `closed_at`

## Historial de Ticket

`tickets_tickethistory` registra eventos funcionales:

- creacion
- actualizacion
- cambio de estado
- cambio de prioridad
- asignacion
- actualizacion SLA

La auditoria tecnica vive en `audit_auditevent`; el historial del ticket vive cerca del dominio de tickets.

## Preparacion AI/RAG

Scripts preparados:

- `tables/001_ai_knowledge_documents.sql`
- `tables/002_ticket_ai_analyses.sql`
- `indexes/001_ai_knowledge_documents_indexes.sql`
- `indexes/002_ticket_ai_analyses_indexes.sql`

`ai_knowledge_documents` esta pensado para documentos internos, runbooks, errores conocidos y soluciones frecuentes.

`ticket_ai_analyses` esta pensado para persistir salidas de agentes IA despues de clasificacion, guardrails y revision humana.

## Convenciones

- Nombres de tablas en snake_case.
- Indices con prefijo `idx_`.
- Constraints con prefijo `ck_` o `uq_`.
- Campos temporales en UTC con `timestamptz`.
- UUID para entidades principales.
- JSONB para metadata flexible.
