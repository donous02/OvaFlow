CREATE TABLE IF NOT EXISTS ticket_ai_analyses (
    id uuid PRIMARY KEY,
    ticket_id uuid NOT NULL REFERENCES tickets_ticket(id) ON DELETE CASCADE,
    priority varchar(30) NOT NULL,
    impact varchar(30) NOT NULL,
    urgency varchar(30) NOT NULL,
    confidence numeric(5, 4) NOT NULL,
    reason text NOT NULL,
    requires_human_review boolean NOT NULL DEFAULT false,
    raw_output jsonb NOT NULL DEFAULT '{}'::jsonb,
    created_at timestamptz NOT NULL DEFAULT now()
);

