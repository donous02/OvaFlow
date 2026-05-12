# Documentacion OvaFlow

Este directorio contiene documentacion tecnica, planificacion y bitacoras de avance por fase.

## Indice

- `plan_de_accion.md`: plan general por fases.
- `fases/fase_01_infraestructura_local.md`: cambios implementados en la base local ejecutable.
- `fases/fase_02_backend_frontend_tickets.md`: cambios implementados para la operacion inicial de tickets.
- `fases/fase_03_database_sla_history.md`: cambios implementados para modelo DB, SLA, historial y readiness AI/RAG.
- `fases/fase_04_api_rest_governance.md`: cambios implementados para OpenAPI, permisos y auditoria API.
- `fases/fase_05_frontend_operational_ui.md`: cambios implementados para la UI operacional de tickets y auditoria.
- `fases/fase_06_async_processing.md`: cambios implementados para Celery, trazabilidad async y notificaciones.
- `database_schema.md`: documentacion del modelo de datos actual y objetos SQL especializados.

## Convencion de documentacion por fase

Cada fase debe tener un archivo en `docs/fases/` con:

- objetivo de la fase
- alcance implementado
- estructura o modulos generados
- endpoints o interfaces nuevas
- decisiones tecnicas importantes
- comandos de verificacion
- estado final y pendientes

Formato recomendado:

```text
fase_XX_nombre_corto.md
```
