# Fase 6: Procesamiento Asincrono

## Objetivo

Mover eventos operativos de OvaFlow hacia procesamiento background con Celery, dejando trazabilidad auditable de tareas y preparando la integracion futura con agentes IA.

## Cambios Implementados

- Modelo `AsyncTaskLog` para registrar ejecucion de tareas.
- Endpoint read-only de task logs.
- Tareas Celery fortalecidas.
- Disparo automatico de tareas al crear o actualizar recursos.
- Notificaciones in-app generadas desde Celery.
- Vista `/audit` ampliada para mostrar audit events y async task logs.

## Backend

### Modelo AsyncTaskLog

Archivo:

```text
src/backend/apps/audit/models.py
```

Campos principales:

- `task_name`
- `task_id`
- `status`
- `entity_type`
- `entity_id`
- `payload`
- `result`
- `error`
- timestamps

Estados:

- `queued`
- `started`
- `success`
- `failed`

### Endpoint

```text
GET /api/v1/async-task-logs/
GET /api/v1/async-task-logs/{id}/
```

Filtros:

- `status`
- `task_name`
- `entity_type`

Search:

- `task_name`
- `task_id`
- `entity_type`
- `entity_id`

### Tareas Celery

Archivo:

```text
src/backend/apps/tickets/tasks.py
```

Tareas:

- `tickets.process_new_ticket`
- `tickets.notify_ticket_change`
- `tickets.process_ticket_comment`
- `tickets.process_ticket_attachment`

### Disparadores

Se encolan tareas desde:

- creacion de ticket
- actualizacion de ticket
- creacion de comentario
- creacion de metadata de adjunto

La auditoria registra los task ids en eventos `*.async_queued`.

## Frontend

La vista:

```text
/audit
```

ahora permite alternar entre:

- Audit events
- Async tasks

Servicios actualizados:

```text
src/frontend/services/audit.ts
```

## Decisiones Tecnicas

- `AsyncTaskLog` vive en `audit` porque es trazabilidad tecnica transversal.
- Las tareas siguen siendo placeholders funcionales, pero ya tienen efectos reales:
  - history events
  - notifications
  - task logs
- La IA no se ejecuta todavia; las tareas dejan el contrato operativo listo para Fase 7.
- La API de task logs es read-only y protegida con permisos de auditoria/soporte/admin.

## Verificacion

Comandos:

```bash
docker compose exec -T backend python manage.py migrate
docker compose exec -T backend python manage.py check
docker compose exec -T frontend npm run build
```

Pruebas:

- crear ticket desde API
- verificar que Celery recibe tareas
- verificar `AsyncTaskLog` con estado `success`
- verificar `/audit` HTTP 200

Resultado:

- Migracion aplicada correctamente.
- Celery proceso tareas con exito.
- `GET /api/v1/async-task-logs/` devuelve logs.
- Frontend compila correctamente.
- Servicios Docker sanos.

## Pendientes

- Agregar retry/backoff explicito por tipo de tarea.
- Agregar colas separadas para IA, notificaciones y default.
- Agregar periodic tasks para SLA.
- Agregar monitoreo tipo Flower o alternativa.
- Agregar tests de tareas Celery.

