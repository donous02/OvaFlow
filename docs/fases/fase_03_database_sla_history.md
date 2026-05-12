# Fase 3: Base de Datos, SLA e Historial

## Objetivo

Fortalecer el modelo de datos de OvaFlow con trazabilidad funcional de tickets, campos SLA iniciales y preparacion PostgreSQL-first para analisis IA, embeddings y RAG.

## Cambios Implementados

- Campos SLA agregados a `Ticket`:
  - `sla_due_at`
  - `first_response_at`
  - `resolved_at`
- Modelo `TicketHistory` agregado.
- Historial automatico en creacion y actualizacion de tickets.
- Summary de tickets ampliado con `sla_at_risk`.
- Detalle frontend muestra historial del ticket.
- Detalle frontend permite editar `sla_due_at`.
- Dashboard frontend muestra metrica `SLA at risk`.
- Documentacion del esquema en `docs/database_schema.md`.
- Scripts SQL especializados para AI/RAG readiness.

## Backend

### Ticket

El modelo `Ticket` ahora incluye campos de control SLA:

- `sla_due_at`: fecha objetivo de atencion/resolucion.
- `first_response_at`: primera respuesta registrada.
- `resolved_at`: fecha de resolucion funcional.

### TicketHistory

Nuevo modelo para historial funcional del dominio de tickets:

- `ticket`
- `actor`
- `event_type`
- `from_value`
- `to_value`
- `metadata`
- `created_at`

Eventos soportados:

- `created`
- `updated`
- `status_changed`
- `priority_changed`
- `assigned`
- `sla_updated`

### API

El serializer de tickets ahora devuelve:

- campos SLA
- ultimos eventos de historial

El endpoint `GET /api/v1/tickets/summary/` ahora incluye:

- `sla_at_risk`

## Database

### Migracion Django

Nueva migracion:

```text
src/backend/apps/tickets/migrations/0002_ticket_sla_tickethistory.py
```

### Scripts SQL Agregados

Tablas documentales para fases futuras:

```text
src/database/DEVDB/tables/001_ai_knowledge_documents.sql
src/database/DEVDB/tables/002_ticket_ai_analyses.sql
```

Indices especializados:

```text
src/database/DEVDB/indexes/001_ai_knowledge_documents_indexes.sql
src/database/DEVDB/indexes/002_ticket_ai_analyses_indexes.sql
```

Estos scripts preparan:

- almacenamiento de documentos internos
- embeddings con `vector(1536)`
- metadata JSONB
- analisis IA por ticket
- indices HNSW para busqueda semantica futura

## Frontend

- Dashboard muestra `SLA at risk`.
- Detalle del ticket muestra historial funcional.
- Detalle del ticket permite editar `sla_due_at`.
- Tipos frontend actualizados para campos SLA e historial.

## Decisiones Tecnicas

- `TicketHistory` vive en el dominio `tickets` porque representa historial funcional del ticket.
- `AuditEvent` se mantiene separado para auditoria tecnica transversal.
- Los objetos AI/RAG se preparan como SQL especializado, no como modelos Django todavia.
- `ai_knowledge_documents` usa `vector(1536)` como default compatible con embeddings comunes de OpenAI.
- La fuente operativa del modelo transaccional sigue siendo Django migrations.

## Verificacion

Comandos ejecutados:

```bash
docker compose exec -T backend python manage.py migrate
docker compose exec -T backend python manage.py check
docker compose exec -T frontend npm run build
```

Pruebas realizadas:

- PATCH de ticket con `sla_due_at`.
- Consulta de detalle con `history_events`.
- Consulta de summary con `sla_at_risk`.
- Rutas frontend:
  - `/dashboard`
  - `/tickets`
  - `/tickets/{id}`

Resultados:

- Migracion aplicada correctamente.
- Backend sin issues.
- Frontend compila correctamente.
- API devuelve SLA e historial.
- Frontend responde HTTP 200 en rutas principales.

## Pendientes

- Calcular SLA automaticamente por prioridad/impacto/urgencia.
- Registrar eventos especificos `sla_updated` cuando cambie solo SLA.
- Agregar UI de timeline mas completa.
- Ejecutar scripts SQL AI/RAG en ambiente dedicado cuando inicie la fase de RAG.
- Agregar tests para historial y summary SLA.

