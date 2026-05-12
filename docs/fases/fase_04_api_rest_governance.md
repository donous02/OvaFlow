# Fase 4: API REST, Documentacion y Gobernanza

## Objetivo

Fortalecer la API REST de OvaFlow con documentacion OpenAPI, permisos iniciales por rol y endpoints de auditoria en solo lectura.

## Cambios Implementados

- Integracion de `drf-spectacular`.
- Schema OpenAPI disponible en `GET /api/schema/`.
- Swagger UI disponible en `GET /api/docs/`.
- Endpoint read-only de auditoria:
  - `GET /api/v1/audit-events/`
  - `GET /api/v1/audit-events/{id}/`
- Permisos reutilizables por rol:
  - admin
  - support_agent
  - requester
  - auditor
- Restriccion de escritura para auditor.
- Restriccion de requester a sus propios tickets.
- Filtros adicionales de tickets por fecha:
  - `created_from`
  - `created_to`

## Backend

### Dependencias

Se agrego:

```text
drf-spectacular
```

### Configuracion

`REST_FRAMEWORK` ahora usa:

```text
drf_spectacular.openapi.AutoSchema
```

Configuracion OpenAPI:

- title: `OvaFlow API`
- version: `0.1.0`
- description: API REST de ticketing enterprise con IA

### Permisos

Archivo:

```text
src/backend/apps/authentication/permissions.py
```

Permisos agregados:

- `IsAdminRole`
- `IsSupportOrAdmin`
- `IsAuditorSupportOrAdminReadOnly`
- `TicketAccessPermission`
- `RelatedTicketAccessPermission`

Reglas iniciales:

- `admin`: acceso operativo completo.
- `support_agent`: acceso operativo completo a tickets.
- `requester`: acceso a sus propios tickets.
- `auditor`: acceso solo lectura.
- `superuser`: se trata como admin aunque no tenga rol asignado.

### Auditoria API

Archivos:

```text
src/backend/apps/audit/serializers.py
src/backend/apps/audit/views.py
```

El endpoint permite consultar eventos de auditoria con:

- busqueda por action, entity_type, entity_id
- filtros por action y entity_type
- ordenamiento por created_at, action, entity_type

## Endpoints Nuevos

```text
GET /api/schema/
GET /api/docs/
GET /api/v1/audit-events/
GET /api/v1/audit-events/{id}/
```

## Endpoints Fortalecidos

`GET /api/v1/tickets/` ahora soporta:

- `status`
- `priority`
- `assignee`
- `created_from`
- `created_to`
- search por title y description
- ordering por created_at, updated_at, priority y status

## Decisiones Tecnicas

- Swagger UI se expone fuera de `/api/v1` porque documenta toda la API, no solo los recursos versionados.
- Auditoria se mantiene en modo solo lectura desde API.
- Los permisos por rol se centralizan en `authentication` para evitar reglas duplicadas en cada app.
- Los permisos de comentarios y adjuntos se calculan contra el ticket relacionado.

## Verificacion

Comandos y pruebas:

```bash
docker compose build backend celery
docker compose up -d backend celery
docker compose exec -T backend python manage.py check
docker compose exec -T backend python manage.py spectacular --validate --file /tmp/schema.yml
```

Validaciones HTTP:

- `GET /api/docs/`: HTTP 200
- `GET /api/schema/`: HTTP 200
- `GET /api/v1/audit-events/`: OK con JWT admin

Resultado de OpenAPI:

- errores: 0
- warnings: 1 warning menor por nombre de enum compartido

## Pendientes

- Agregar tests automatizados de permisos por rol.
- Resolver warning de enum naming en OpenAPI si crece la documentacion publica.
- Agregar filtros avanzados con `django-filter`.
- Documentar ejemplos de requests/responses por endpoint.
- Implementar permisos finos para comentarios internos.
