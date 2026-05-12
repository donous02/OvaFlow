# Fase 1: Infraestructura Local

## Objetivo

Levantar una base local ejecutable para OvaFlow con separacion clara entre backend, frontend, AI services y database.

## Cambios Implementados

- Creacion de estructura principal:
  - `src/backend`
  - `src/frontend`
  - `src/ai-services`
  - `src/database/DEVDB`
- Creacion de archivos base:
  - `.gitignore`
  - `.env.example`
  - `.env` local ignorado por Git
  - `docker-compose.yml`
- Docker Compose con servicios:
  - PostgreSQL con pgvector
  - Redis
  - Backend Django REST
  - Worker Celery
  - Frontend Next.js
- Inicializacion de PostgreSQL con extension `vector`.
- Documentacion local de DEVDB en `src/database/DEVDB/README.md`.

## Backend

- Proyecto Django en `src/backend`.
- Configuracion central en `config`.
- Dependencias base:
  - Django
  - Django REST Framework
  - SimpleJWT
  - django-cors-headers
  - django-environ
  - psycopg
  - Celery
  - Redis
  - OpenAI SDK
  - LangGraph
- Apps iniciales:
  - `authentication`
  - `users`
  - `roles`
  - `tickets`
  - `audit`
  - `health`
- Usuario custom desde el inicio.
- JWT configurado para login, refresh y logout.
- Healthcheck en `GET /api/v1/health/`.

## Frontend

- App Next.js en `src/frontend`.
- TypeScript, Tailwind CSS y estructura compatible con shadcn/ui.
- Pantallas iniciales:
  - home
  - login
  - dashboard placeholder
  - listado de tickets placeholder
  - detalle de ticket placeholder
  - creacion de ticket placeholder
- Cliente API base en `src/frontend/services/api.ts`.

## AI Services

- Dominio aislado en `src/ai-services`.
- Carpetas creadas para:
  - agentes de clasificacion
  - recomendacion
  - SLA
  - semantic search
  - guardrails
  - workflows
  - prompts
  - tools
  - embeddings
- Contratos iniciales con Pydantic para analisis de tickets.

## Endpoints Iniciales

- `GET /api/v1/health/`
- `POST /api/v1/auth/login/`
- `POST /api/v1/auth/refresh/`
- `POST /api/v1/auth/logout/`
- `GET /api/v1/users/me/`
- `GET /api/v1/tickets/`
- `POST /api/v1/tickets/`
- `GET /api/v1/tickets/{id}/`
- `PATCH /api/v1/tickets/{id}/`

## Decisiones Tecnicas

- PostgreSQL es la fuente principal de datos.
- Django migrations son la fuente operativa inicial del modelo transaccional.
- SQL manual en `src/database/DEVDB` se reserva para extensiones, seeds, indices avanzados, funciones, triggers y documentacion DB.
- `pgvector` queda habilitado desde el inicio aunque RAG se implemente en fases posteriores.
- Celery queda activo desde Fase 1 para evitar acoplar procesamiento IA al request HTTP.
- El frontend se comunica con backend por API REST versionada en `/api/v1`.

## Verificacion

Comandos ejecutados:

```bash
docker compose config
docker compose build
docker compose up -d
docker compose exec -T backend python manage.py check
```

Resultados:

- Docker Compose valido.
- Imagenes backend, celery y frontend construidas.
- PostgreSQL y Redis saludables.
- Migraciones aplicadas correctamente.
- Backend healthcheck OK.
- Frontend disponible en `http://localhost:3000`.
- API disponible en `http://localhost:8000/api/v1`.

## Pendientes

- Endurecer imagenes Docker para produccion.
- Agregar CI/CD.
- Agregar tests automatizados.
- Configurar usuario no-root para todos los servicios que aplique.

