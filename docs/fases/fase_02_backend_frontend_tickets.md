# Fase 2: Backend, Frontend y Operacion Inicial de Tickets

## Objetivo

Convertir la base local de OvaFlow en una primera experiencia funcional para operar tickets desde frontend y backend.

## Cambios Implementados

- Modulos backend agregados:
  - `comments`
  - `attachments`
  - `notifications`
- API de roles en modo lectura.
- API de comentarios filtrable por ticket.
- API de adjuntos como metadatos de archivo.
- Endpoint de resumen para dashboard.
- Auditoria basica en acciones principales.
- Frontend conectado con JWT y API real.
- Login funcional con persistencia local de tokens.
- Logout funcional desde UI.
- Refresh automatico basico del access token.
- Listado real de tickets.
- Creacion real de tickets.
- Detalle real de ticket.
- Edicion basica de ticket.

## Backend

### Nuevos modelos

- `Comment`
  - ticket
  - author
  - body
  - is_internal
  - timestamps
- `Attachment`
  - ticket
  - uploaded_by
  - file_name
  - content_type
  - size_bytes
  - storage_key
  - created_at
- `Notification`
  - recipient
  - channel
  - status
  - subject
  - body
  - metadata
  - timestamps

### Auditoria

Se agrego `record_audit_event` como servicio interno para registrar:

- `ticket.created`
- `ticket.updated`
- `comment.created`
- `attachment.created`

### Endpoints agregados

- `GET /api/v1/roles/`
- `GET /api/v1/tickets/summary/`
- `GET /api/v1/comments/?ticket={id}`
- `POST /api/v1/comments/`
- `GET /api/v1/attachments/?ticket={id}`
- `POST /api/v1/attachments/`

### Endpoints fortalecidos

- `GET /api/v1/tickets/`
  - filtros por `status`, `priority`, `assignee`
  - busqueda por `title`, `description`
  - ordenamiento por fechas, prioridad y estado
- `PATCH /api/v1/tickets/{id}/`
  - edicion de status, priority, impact y urgency
  - registro de auditoria

## Frontend

### Servicios

- `services/auth.ts`
  - login
  - refresh token
  - logout
- `services/authenticated-api.ts`
  - helper de requests autenticados
  - refresh automatico basico
- `services/tickets.ts`
  - listar tickets
  - obtener ticket por id
  - crear ticket
  - actualizar ticket
  - obtener summary
- `store/session.ts`
  - persistencia local de access token y refresh token

### UI

- `AppShell` con navegacion y logout.
- Dashboard conectado a `GET /api/v1/tickets/summary/`.
- Tickets conectado a `GET /api/v1/tickets/`.
- Filtros de tickets por estado y prioridad.
- Creacion de tickets conectada a `POST /api/v1/tickets/`.
- Detalle de ticket conectado a `GET /api/v1/tickets/{id}/`.
- Edicion de ticket conectada a `PATCH /api/v1/tickets/{id}/`.

## Decisiones Tecnicas

- Los adjuntos se modelan primero como metadatos. La carga binaria real queda para una fase posterior con politica explicita de storage y seguridad.
- La sesion frontend usa `localStorage` para desarrollo local. En fases posteriores puede migrarse a cookies httpOnly si se requiere mayor seguridad.
- El refresh automatico se mantiene simple y local al cliente.
- La auditoria se registra desde servicios backend, no desde el frontend.
- La UI prioriza operacion funcional antes de componentes visuales avanzados.

## Verificacion

Comandos y validaciones ejecutadas:

```bash
docker compose exec -T backend python manage.py migrate
docker compose exec -T backend python manage.py check
docker compose exec -T frontend npm run build
```

Pruebas realizadas:

- Login con usuario local `admin`.
- Creacion de ticket via API.
- Creacion de comentario via API.
- Creacion de adjunto via API.
- Consulta de summary via API.
- PATCH de ticket via API.
- Rutas frontend:
  - `/login`
  - `/dashboard`
  - `/tickets`
  - `/tickets/new`
  - `/tickets/{id}`

Resultados:

- Migraciones aplicadas correctamente.
- Backend sin issues en system check.
- Frontend compila correctamente.
- Servicios Docker activos.
- PostgreSQL y Redis saludables.

## Usuario Local de Prueba

```text
username: admin
password: admin12345
```

## Pendientes

- Crear UI para comentarios dentro del detalle de ticket.
- Crear UI para adjuntos dentro del detalle de ticket.
- Agregar tests backend para modelos y endpoints.
- Agregar tests frontend para login y flujos principales.
- Mejorar seguridad de sesion para produccion.
- Agregar permisos por rol.
- Agregar SLA inicial.

