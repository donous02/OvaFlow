# Plan de Accion por Fases

Este documento define el plan inicial para construir OvaFlow, el sistema de tickets con IA descrito en el README principal.

## Documentacion por Fase

Cada fase implementada debe dejar una bitacora tecnica en `docs/fases/`.

La bitacora debe incluir:

- objetivo
- alcance implementado
- modulos generados
- endpoints o interfaces nuevas
- decisiones tecnicas relevantes
- comandos de verificacion
- estado final y pendientes

Bitacoras actuales:

- `docs/fases/fase_01_infraestructura_local.md`
- `docs/fases/fase_02_backend_frontend_tickets.md`
- `docs/fases/fase_03_database_sla_history.md`
- `docs/fases/fase_04_api_rest_governance.md`
- `docs/fases/fase_05_frontend_operational_ui.md`
- `docs/fases/fase_06_async_processing.md`

## Fase 0: Orden Inicial

Objetivo: dejar el proyecto organizado y listo para crecer.

- Crear o confirmar la estructura real del proyecto:
  - `src/backend`
  - `src/frontend`
  - `src/ai-services`
  - `src/database/DEVDB`
  - `docs`
- Inicializar Git si todavia no existe.
- Definir ramas base:
  - `main`
  - `develop`
  - `feature/*`
  - `bugfix/*`
  - `hotfix/*`
- Crear archivos base:
  - `.gitignore`
  - `.env.example`
  - `docker-compose.yml`
  - documentacion inicial en `docs/`
- Revisar que no existan credenciales reales versionadas.

## Fase 1: Infraestructura Local

Objetivo: levantar los servicios minimos necesarios para desarrollo.

- Configurar Docker Compose con:
  - PostgreSQL
  - Redis
  - Backend Django
  - Frontend Next.js
- Configurar PostgreSQL:
  - base de datos local
  - usuario de aplicacion
  - extension `pgvector`
- Separar variables de entorno:
  - `connection.env` para configuracion local
  - `.env.example` como plantilla segura
- Validar conexion del backend con PostgreSQL.
- Validar conexion de Celery con Redis.

## Fase 2: Backend Django

Objetivo: construir la base del backend y la API principal.

- Crear proyecto Django en `src/backend`.
- Instalar dependencias iniciales:
  - Django
  - Django REST Framework
  - psycopg
  - django-environ
  - celery
  - redis
  - openai
  - langgraph
  - ruff
  - black
- Crear apps base:
  - `authentication`
  - `users`
  - `roles`
  - `tickets`
  - `comments`
  - `attachments`
  - `notifications`
  - `audit`
- Crear modelos iniciales:
  - Usuario
  - Rol
  - Ticket
  - Comentario
  - Adjunto
  - Historial de ticket
  - Evento de auditoria
- Configurar Django REST Framework.
- Crear endpoints iniciales de salud y tickets.

## Fase 3: Base de Datos

Objetivo: definir el modelo relacional y preparar soporte para busqueda semantica.

- Disenar el modelo relacional inicial:
  - usuarios
  - roles
  - tickets
  - estados
  - prioridades
  - comentarios
  - adjuntos
  - auditoria
- Definir catalogos:
  - prioridad
  - impacto
  - urgencia
  - estado del ticket
  - tipo de incidente
- Preparar scripts SQL en:
  - `src/database/DEVDB/tables`
  - `src/database/DEVDB/constraints`
  - `src/database/DEVDB/indexes`
  - `src/database/DEVDB/seeds`
- Agregar soporte futuro para embeddings:
  - tabla de documentos o knowledge base
  - columna vectorial con `pgvector`
  - indices vectoriales
- Definir convenciones de nombres para tablas, constraints e indices.

Estado inicial implementado:

- Campos SLA agregados al modelo de tickets.
- Modelo `TicketHistory` agregado para trazabilidad funcional.
- Summary extendido con metrica `sla_at_risk`.
- Scripts SQL preparados para documentos AI/RAG y analisis IA por ticket.
- Documentacion del esquema creada en `docs/database_schema.md`.

## Fase 4: API REST

Objetivo: exponer las operaciones principales del sistema.

- Crear endpoints para:
  - login/logout
  - usuarios
  - roles
  - tickets
  - comentarios
  - adjuntos
  - dashboard basico
- Implementar permisos:
  - administrador
  - agente de soporte
  - usuario solicitante
  - auditor o solo lectura
- Agregar filtros:
  - estado
  - prioridad
  - asignado a
  - fecha
  - SLA
- Agregar paginacion y ordenamiento.
- Documentar contratos de API.

Estado inicial implementado:

- API de roles en modo lectura.
- API de comentarios filtrable por ticket.
- API de adjuntos como metadatos de archivo.
- Auditoria basica para creacion y actualizacion de tickets, comentarios y adjuntos.
- Endpoint `GET /api/v1/tickets/summary/` para dashboard.
- Pantallas frontend iniciales de dashboard, cola de tickets, detalle y creacion.
- Documentacion OpenAPI en `GET /api/schema/`.
- Swagger UI en `GET /api/docs/`.
- Endpoint de auditoria en solo lectura `GET /api/v1/audit-events/`.
- Permisos iniciales por rol para admin, soporte, requester y auditor.

## Fase 5: Frontend Next.js

Objetivo: construir la primera experiencia web usable.

- Crear app Next.js en `src/frontend`.
- Configurar:
  - TypeScript
  - Tailwind CSS
  - shadcn/ui
  - ESLint
  - Prettier
- Construir pantallas base:
  - login
  - dashboard
  - listado de tickets
  - detalle de ticket
  - creacion de ticket
  - comentarios
  - administracion basica
- Conectar frontend con la API REST.
- Definir componentes reutilizables para formularios, tablas y estados.

Estado inicial implementado:

- `AppShell` con navegacion a dashboard, tickets y auditoria.
- Login JWT funcional con sesion local.
- Dashboard conectado a metricas reales.
- Cola de tickets conectada a API real con filtros.
- Creacion y edicion de tickets desde frontend.
- Detalle operacional de ticket con comentarios, adjuntos metadata e historial.
- Vista de auditoria conectada a `GET /api/v1/audit-events/`.

## Fase 6: Procesamiento Asincrono

Objetivo: mover tareas pesadas o automaticas fuera del request principal.

- Configurar Celery y Redis.
- Crear tareas iniciales:
  - procesamiento de ticket nuevo
  - clasificacion IA
  - generacion de resumen
  - notificaciones
  - generacion de embeddings
- Definir eventos que disparan tareas:
  - creacion de ticket
  - actualizacion de descripcion
  - nuevo comentario
  - ejecucion manual desde backend
- Registrar estado de las tareas para trazabilidad.

Estado inicial implementado:

- Modelo `AsyncTaskLog` para trazabilidad de tareas Celery.
- Endpoint `GET /api/v1/async-task-logs/`.
- Tareas Celery para tickets nuevos, cambios de tickets, comentarios y adjuntos.
- Notificaciones in-app creadas desde tareas asincronas.
- Auditoria registra los task ids encolados.
- Vista `/audit` permite alternar entre audit events y async task logs.

## Fase 7: Agentes IA

Objetivo: implementar los agentes descritos en la arquitectura del README.

- Crear modulo `src/ai-services`.
- Implementar agentes por responsabilidad:
  - extractor de contexto
  - clasificador de impacto
  - clasificador de urgencia
  - decisor de prioridad
  - recomendador
  - guardrail
- Definir contratos de entrada y salida en JSON.
- Integrar agentes con Celery.
- Guardar resultados IA en la base de datos:
  - prioridad sugerida
  - impacto
  - urgencia
  - confianza
  - motivo
  - resumen
  - recomendaciones
  - estado de revision humana
- Agregar validaciones para evitar cambios automaticos riesgosos.

## Fase 8: RAG y Busqueda Semantica

Objetivo: permitir recomendaciones basadas en conocimiento interno y tickets historicos.

- Crear base de conocimiento:
  - documentos internos
  - errores conocidos
  - soluciones frecuentes
  - runbooks
- Generar embeddings.
- Guardar embeddings en PostgreSQL con `pgvector`.
- Crear busqueda semantica para:
  - tickets similares
  - soluciones previas
  - recomendaciones automaticas
- Integrar resultados semanticos con el agente recomendador.

## Fase 9: Dashboard y Metricas

Objetivo: dar visibilidad operativa del sistema.

- Crear metricas iniciales:
  - tickets abiertos
  - tickets cerrados
  - tickets criticos
  - SLA vencidos
  - tiempo promedio de resolucion
  - tickets por prioridad
  - tickets por estado
- Crear endpoints agregados para dashboard.
- Mostrar graficos y tablas en frontend.
- Preparar filtros por fecha, equipo, prioridad y estado.

## Fase 10: Calidad y Deployment

Objetivo: preparar el proyecto para evolucionar con calidad y poder desplegarse.

- Agregar pruebas:
  - tests de modelos
  - tests de API
  - tests de permisos
  - tests basicos de frontend
- Configurar herramientas:
  - Ruff
  - Black
  - ESLint
  - Prettier
- Preparar CI/CD.
- Preparar despliegue:
  - Docker
  - Nginx
  - variables por ambiente
  - observabilidad basica
- Definir estrategia de logs, errores y monitoreo.

## Primer Sprint Recomendado

Objetivo: obtener una base viva, ejecutable y lista para crecer.

1. Crear estructura real del proyecto.
2. Crear `docker-compose.yml` con PostgreSQL y Redis.
3. Crear `.env.example`.
4. Inicializar backend Django.
5. Conectar Django a PostgreSQL.
6. Crear apps `users`, `roles`, `tickets`, `comments` y `audit`.
7. Crear modelo inicial de `Ticket`.
8. Exponer primer endpoint REST: `GET /api/tickets/`.
9. Documentar setup local en el README.

## Criterios de Exito del Primer Sprint

- El proyecto levanta localmente con Docker Compose.
- PostgreSQL y Redis funcionan.
- Django conecta correctamente con la base de datos.
- Existe un modelo inicial de tickets.
- Existe al menos un endpoint REST funcional.
- El README explica como levantar el entorno local.
