-- Migration: Create documents table for GeM Copilot AI (Phase 6)

CREATE TABLE IF NOT EXISTS documents (
    id SERIAL PRIMARY KEY,
    tender_id INTEGER NOT NULL REFERENCES tenders(id),
    uploaded_by INTEGER NOT NULL REFERENCES users(id),
    original_filename VARCHAR(255) NOT NULL,
    stored_filename VARCHAR(255) NOT NULL UNIQUE,
    file_type VARCHAR(20) NOT NULL
        CHECK (file_type IN ('pdf', 'doc', 'docx')),
    file_size BIGINT NOT NULL CHECK (file_size > 0),
    storage_path TEXT NOT NULL,
    extracted_text TEXT,
    version INTEGER NOT NULL DEFAULT 1,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ NULL
);

CREATE INDEX IF NOT EXISTS idx_documents_tender_id
    ON documents(tender_id) WHERE deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_documents_uploaded_by
    ON documents(uploaded_by) WHERE deleted_at IS NULL;
