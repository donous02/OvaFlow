CREATE TABLE IF NOT EXISTS ai_knowledge_documents (
    id uuid PRIMARY KEY,
    title varchar(220) NOT NULL,
    source_type varchar(60) NOT NULL,
    source_uri text NOT NULL DEFAULT '',
    content text NOT NULL,
    metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
    embedding vector(1536),
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);

