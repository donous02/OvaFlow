CREATE INDEX IF NOT EXISTS idx_ticket_ai_analyses_ticket_created
    ON ticket_ai_analyses (ticket_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_ticket_ai_analyses_review
    ON ticket_ai_analyses (requires_human_review, created_at DESC);

