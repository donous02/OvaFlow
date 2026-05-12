# Fase 5: Frontend Operacional

## Objetivo

Convertir el frontend de OvaFlow en una primera experiencia operacional real conectada a la API REST.

## Cambios Implementados

- Navegacion principal con `AppShell`.
- Login funcional con JWT.
- Logout funcional desde la UI.
- Refresh automatico basico de access token.
- Dashboard conectado a metricas reales.
- Cola de tickets conectada a API real.
- Filtros de tickets por estado y prioridad.
- Creacion de tickets desde frontend.
- Detalle de ticket conectado a API real.
- Edicion de ticket desde frontend.
- Comentarios en detalle de ticket.
- Adjuntos como metadata en detalle de ticket.
- Historial funcional visible en detalle de ticket.
- Vista de auditoria en `/audit`.

## Servicios Frontend

Archivos nuevos o fortalecidos:

```text
src/frontend/services/auth.ts
src/frontend/services/authenticated-api.ts
src/frontend/services/tickets.ts
src/frontend/services/comments.ts
src/frontend/services/attachments.ts
src/frontend/services/audit.ts
src/frontend/store/session.ts
```

Responsabilidades:

- autenticacion
- refresh token
- requests autenticados
- persistencia local de sesion
- acceso typed a tickets, comentarios, adjuntos y auditoria

## Pantallas

### Login

Ruta:

```text
/login
```

Permite autenticarse contra:

```text
POST /api/v1/auth/login/
```

### Dashboard

Ruta:

```text
/dashboard
```

Consume:

```text
GET /api/v1/tickets/summary/
```

### Tickets

Ruta:

```text
/tickets
```

Consume:

```text
GET /api/v1/tickets/
```

Incluye filtros:

- status
- priority

### Crear Ticket

Ruta:

```text
/tickets/new
```

Consume:

```text
POST /api/v1/tickets/
```

### Detalle de Ticket

Ruta:

```text
/tickets/{id}
```

Consume:

```text
GET /api/v1/tickets/{id}/
PATCH /api/v1/tickets/{id}/
GET /api/v1/comments/?ticket={id}
POST /api/v1/comments/
GET /api/v1/attachments/?ticket={id}
POST /api/v1/attachments/
```

Permite:

- ver datos principales
- editar status, priority, impact, urgency y SLA
- agregar comentarios
- agregar metadata de adjuntos
- ver historial

### Auditoria

Ruta:

```text
/audit
```

Consume:

```text
GET /api/v1/audit-events/
```

Incluye filtros:

- action
- entity_type

## Decisiones Tecnicas

- Se mantiene `localStorage` para sesion en esta etapa de desarrollo local.
- La carga real de archivos sigue fuera de alcance; adjuntos son metadata.
- La UI prioriza flujo operacional sobre pulido visual avanzado.
- La logica de permisos vive en backend; el frontend solo refleja errores o estados.
- `AppShell` centraliza navegacion y logout para reducir duplicacion.

## Verificacion

Comandos ejecutados:

```bash
docker compose exec -T frontend npm run build
docker compose exec -T backend python manage.py check
```

Validaciones HTTP:

- `/audit`: HTTP 200
- `/tickets/{id}`: HTTP 200
- APIs de comentarios y adjuntos: OK con JWT admin

Resultado:

- Frontend compila sin errores.
- Backend sin issues.
- UI operacional disponible en localhost.

## Pendientes

- Mejorar UX visual del detalle de ticket.
- Agregar estados de loading por seccion.
- Agregar validaciones de formulario con Zod/react-hook-form.
- Agregar paginacion visible en tickets y auditoria.
- Agregar UI para comentarios internos segun rol.
- Agregar carga real de archivos con storage seguro.
- Agregar tests E2E para flujos principales.

