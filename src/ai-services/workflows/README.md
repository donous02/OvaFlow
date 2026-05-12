# Workflows

Future LangGraph workflow definitions live here.

The intended Phase 2+ flow is:

1. Ticket is created in Django.
2. Celery receives the ticket ID.
3. LangGraph runs classification and guardrail nodes.
4. Django persists AI analysis results.
5. Frontend displays suggestions for human review.

