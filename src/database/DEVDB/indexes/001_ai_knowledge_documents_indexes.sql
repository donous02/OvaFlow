CREATE INDEX IF NOT EXISTS idx_ai_knowledge_documents_source_type
    ON ai_knowledge_documents (source_type);

CREATE INDEX IF NOT EXISTS idx_ai_knowledge_documents_metadata
    ON ai_knowledge_documents USING gin (metadata);

CREATE INDEX IF NOT EXISTS idx_ai_knowledge_documents_embedding
    ON ai_knowledge_documents USING hnsw (embedding vector_cosine_ops);

