# OvaFlow

## Descripción

OvaFlow es una plataforma web de gestión de tickets e incidentes empresariales, integrada con agentes de Inteligencia Artificial para automatizar análisis, clasificación, recomendaciones y soporte técnico.

El objetivo del proyecto es construir un sistema moderno de tickets orientado a entornos empresariales, utilizando Python, PostgreSQL y agentes IA como parte central de la arquitectura.

---

# Objetivos del Proyecto

- Gestionar tickets e incidentes empresariales
- Automatizar clasificación de tickets mediante IA
- Implementar agentes IA multiagente
- Integrar búsqueda semántica y RAG
- Construir una arquitectura moderna y escalable
- Aprender desarrollo backend moderno con Python
- Utilizar PostgreSQL como base de datos principal
- Implementar APIs REST profesionales
- Integrar procesamiento asíncrono
- Aplicar buenas prácticas de arquitectura empresarial

---

# Stack Tecnológico

## Frontend

- Next.js
- React
- Tailwind CSS
- shadcn/ui

### Función

Responsable de la interfaz web del sistema.

Permite:

- Gestión visual de tickets
- Dashboard
- Formularios
- Chat IA
- Visualización de métricas
- Navegación del sistema

---

## Backend

- Django
- Django REST Framework

### Función

Responsable de la lógica empresarial.

Permite:

- Gestión de tickets
- Gestión de usuarios
- Roles y permisos
- APIs REST
- Seguridad
- Auditoría
- Integración IA

---

## Base de Datos

- PostgreSQL
- pgvector

### Función

Responsable del almacenamiento de datos.

Permite:

- Gestión relacional
- Almacenamiento de tickets
- Historial
- Auditoría
- Embeddings vectoriales
- Búsqueda semántica

---

## Procesamiento Asíncrono

- Celery
- Redis

### Función

Responsable de ejecutar tareas en background.

Permite:

- Procesamiento IA
- Generación embeddings
- Notificaciones
- Emails
- Automatizaciones
- Procesos pesados

---

## Inteligencia Artificial

- LangGraph
- OpenAI SDK

### Función

Responsable de la orquestación de agentes IA.

Permite:

- Clasificación automática
- Recomendaciones
- RAG
- Semantic Search
- Análisis inteligente
- Automatización IA

---

## Infraestructura

- Docker
- Docker Compose
- Nginx

### Función

Responsable del despliegue y ejecución de servicios.

Permite:

- Contenedores
- Portabilidad
- Ambientes estandarizados
- Reverse proxy
- Escalabilidad

---

# Arquitectura General

```text
Frontend (Next.js)
        ↓
Backend API (Django REST)
        ↓
PostgreSQL
        ↓
Celery + Redis
        ↓
AI Agents (LangGraph)
        ↓
OpenAI API
```

---

# Funcionalidades Principales

## Gestión de Tickets

- Crear tickets
- Editar tickets
- Comentarios
- Adjuntos
- Estados
- Prioridades
- SLA
- Asignaciones
- Historial de cambios

---

## Gestión de Usuarios

- Login
- Roles
- Permisos
- Administración
- Auditoría

---

## Inteligencia Artificial

- Clasificación automática de tickets
- Detección de severidad
- Generación de resúmenes
- Recomendaciones automáticas
- Búsqueda semántica
- RAG empresarial
- Asistente IA conversacional

---

## Dashboard

- Métricas
- Estadísticas
- SLA
- Tickets abiertos/cerrados
- Tendencias
- Reportes

---

# Arquitectura de Agentes IA

## Agente Extractor de Contexto

Responsable de:

- Extraer información clave
- Detectar sistemas afectados
- Identificar errores técnicos
- Analizar descripción y adjuntos

### Ejemplo de salida

```json
{
  "sistema_afectado": "API Cedulados",
  "ambiente": "PROD",
  "error_detectado": "ORA-24247",
  "tipo_incidente": "Integración/API",
  "hay_indisponibilidad": true
}
```

---

## Agente Clasificador de Impacto

Responsable de:

- Evaluar impacto operacional
- Determinar criticidad
- Detectar ambientes afectados
- Medir alcance del incidente

### Clasificaciones

```text
ALTO
MEDIO
BAJO
```

---

## Agente Clasificador de Urgencia

Responsable de:

- Determinar rapidez requerida
- Detectar bloqueos operacionales
- Analizar severidad temporal
- Priorizar atención inmediata

### Clasificaciones

```text
ALTA
MEDIA
BAJA
```

---

## Agente Decisor de Prioridad

Responsable de:

- Calcular prioridad final
- Aplicar reglas SLA
- Consolidar análisis IA
- Generar clasificación oficial

### Ejemplo de salida

```json
{
  "prioridad": "CRITICA",
  "urgencia": "ALTA",
  "impacto": "ALTO",
  "confianza": 0.91,
  "motivo": "Incidente en producción que bloquea un servicio crítico."
}
```

---

## Agente Recomendador

Responsable de:

- Sugerir soluciones
- Generar acciones recomendadas
- Detectar posibles causas
- Generar respuestas técnicas

---

## Agente Guardrail

Responsable de:

- Validar coherencia
- Detectar clasificaciones incorrectas
- Forzar revisión humana
- Evitar falsos positivos

---

# Matriz de Prioridades

| Impacto | Urgencia | Prioridad |
|---|---|---|
| Alto | Alta | Crítica |
| Alto | Media | Alta |
| Alto | Baja | Media |
| Medio | Alta | Alta |
| Medio | Media | Media |
| Medio | Baja | Baja |
| Bajo | Alta | Media |
| Bajo | Media | Baja |
| Bajo | Baja | Baja |

---

# Estructura del Proyecto

```text
C:.
├───docs
│
├───skills
│   └───.agents
│       └───skills
│           ├───postgres-patterns
│           ├───postgresql-optimization
│           ├───supabase-postgres-best-practices
│           │   └───references
│           └───vercel-react-best-practices
│               └───rules
│
└───src
    ├───backend
    │   ├───apps
    │   │   ├───authentication
    │   │   ├───users
    │   │   ├───roles
    │   │   ├───tickets
    │   │   ├───comments
    │   │   ├───attachments
    │   │   ├───notifications
    │   │   └───audit
    │   │
    │   ├───config
    │   ├───requirements
    │   └───manage.py
    │
    ├───frontend
    │   ├───app
    │   ├───components
    │   ├───services
    │   ├───hooks
    │   ├───store
    │   └───public
    │
    ├───ai-services
    │   ├───agents
    │   │   ├───classification
    │   │   ├───recommendation
    │   │   ├───sla
    │   │   ├───semantic-search
    │   │   └───guardrails
    │   │
    │   ├───prompts
    │   ├───workflows
    │   ├───tools
    │   └───embeddings
    │
    └───database
        └───DEVDB
            ├───constraints
            ├───functions
            ├───indexes
            ├───procedures
            ├───security
            ├───seeds
            ├───sequences
            ├───tables
            ├───test-data
            ├───triggers
            └───views
```

---

# Descripción de Directorios

## docs

Documentación funcional, técnica y arquitectónica del proyecto.

---

## skills

Repositorio de reglas, patrones y buenas prácticas consumidas por los agentes IA.

Incluye:

- Patrones PostgreSQL
- Optimización SQL
- Buenas prácticas React/Vercel
- Reglas IA
- Referencias técnicas

---

## src/backend

Contiene el backend principal desarrollado en Django.

Responsable de:

- APIs REST
- Autenticación
- Gestión de tickets
- Roles y permisos
- Lógica empresarial

---

## src/frontend

Contiene el frontend web desarrollado en Next.js.

Responsable de:

- Dashboard
- Formularios
- Gestión visual
- Chat IA
- Interfaz web

---

## src/ai-services

Contiene la lógica de agentes IA.

Responsable de:

- Clasificación de tickets
- Recomendaciones
- RAG
- Búsqueda semántica
- SLA inteligente
- Guardrails IA

---

## src/database

Contiene los objetos PostgreSQL organizados por tipo de objeto.

---

# Roadmap

## Fase 1

- Configuración base
- Docker
- PostgreSQL
- Django
- Next.js
- Autenticación

---

## Fase 2

- CRUD Tickets
- Roles
- Comentarios
- Adjuntos
- Dashboard inicial

---

## Fase 3

- APIs REST
- SLA
- Auditoría
- Métricas

---

## Fase 4

- Integración IA
- Clasificación automática
- Recomendaciones IA

---

## Fase 5

- RAG
- pgvector
- Semantic Search

---

## Fase 6

- CI/CD
- Observabilidad
- Deployment
- Optimización

---

# Convenciones

## Backend

- Python 3.12+
- PEP8
- Black
- Ruff
- Type Hints

---

## Frontend

- TypeScript
- ESLint
- Prettier

---

## Git

### Branches

```text
main
develop
feature/*
bugfix/*
hotfix/*
```

---

# Variables de Entorno

## Backend

```env
POSTGRES_DB=
POSTGRES_USER=
POSTGRES_PASSWORD=
POSTGRES_HOST=
POSTGRES_PORT=

REDIS_HOST=
REDIS_PORT=

OPENAI_API_KEY=
DJANGO_SECRET_KEY=
DJANGO_DEBUG=
```

---

# Setup Local Fase 1

## Requisitos

- Docker
- Docker Compose

## Servicios

El entorno local levanta:

- PostgreSQL con pgvector
- Redis
- Backend Django REST
- Worker Celery
- Frontend Next.js

## Comandos

Copiar variables de entorno si es necesario:

```bash
cp .env.example .env
```

Levantar el entorno:

```bash
docker compose up --build
```

URLs locales:

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8000/api/v1`
- Healthcheck: `http://localhost:8000/api/v1/health/`
- PostgreSQL externo: `localhost:15432`

Endpoints iniciales:

- `POST /api/v1/auth/login/`
- `POST /api/v1/auth/refresh/`
- `POST /api/v1/auth/logout/`
- `GET /api/v1/users/me/`
- `GET /api/v1/roles/`
- `GET /api/v1/tickets/`
- `POST /api/v1/tickets/`
- `GET /api/v1/tickets/{id}/`
- `PATCH /api/v1/tickets/{id}/`
- `GET /api/v1/tickets/summary/`
- `GET /api/v1/comments/?ticket={id}`
- `POST /api/v1/comments/`
- `GET /api/v1/attachments/?ticket={id}`
- `POST /api/v1/attachments/`
- `GET /api/v1/audit-events/`
- `GET /api/v1/async-task-logs/`
- `GET /api/schema/`
- `GET /api/docs/`

Nota: `.env` y `connection.env` son archivos locales y no deben versionarse.

---

# Objetivo Final

Construir una plataforma empresarial moderna que combine:

- Gestión de tickets
- Arquitectura backend moderna
- PostgreSQL
- APIs REST
- Procesamiento asíncrono
- Agentes IA
- RAG
- Automatización empresarial
utilizando buenas prácticas de desarrollo y arquitectura escalable.
