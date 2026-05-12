# OvaFlow AI Services

This domain contains the AI orchestration layer for future LangGraph workflows.

Phase 1 keeps AI services isolated from request/response traffic. Django creates tickets and Celery will later trigger agent workflows asynchronously.

## Initial Agent Responsibilities

- Context extractor: extracts affected system, environment, error signals, and incident type.
- Impact classifier: evaluates operational impact.
- Urgency classifier: evaluates response urgency.
- Priority decision agent: combines impact and urgency using the OvaFlow priority matrix.
- Recommendation agent: proposes resolution steps and related knowledge.
- Guardrail agent: validates coherence and flags cases requiring human review.

