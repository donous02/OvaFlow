-- Reference values mirrored by Django TextChoices for local database documentation.
-- The transactional source of truth for Phase 1 remains Django migrations.
SELECT 'ticket_status: open, in_progress, resolved, closed' AS ovaflow_seed_note;
SELECT 'ticket_priority: low, medium, high, critical' AS ovaflow_seed_note;
SELECT 'ticket_impact: low, medium, high' AS ovaflow_seed_note;
SELECT 'ticket_urgency: low, medium, high' AS ovaflow_seed_note;

