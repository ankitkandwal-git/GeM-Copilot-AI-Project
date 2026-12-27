-- Migration: Create tenders table for GeM Guardian AI (Phase 2)

CREATE TABLE IF NOT EXISTS tenders (
    id SERIAL PRIMARY KEY,
    tender_number VARCHAR(50) NOT NULL UNIQUE,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    department VARCHAR(150) NOT NULL,
    estimated_value NUMERIC(15, 2) NOT NULL CHECK (estimated_value > 0),
    bid_start_date TIMESTAMPTZ NOT NULL,
    bid_end_date TIMESTAMPTZ NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'Draft'
        CHECK (status IN ('Draft', 'Published', 'Closed', 'Cancelled')),
    created_by INTEGER NOT NULL REFERENCES users(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ NULL,
    CONSTRAINT chk_bid_dates CHECK (bid_end_date > bid_start_date)
);

-- Indexes for common queries and soft-delete filtering
CREATE INDEX IF NOT EXISTS idx_tenders_status ON tenders(status) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_tenders_created_by ON tenders(created_by);
CREATE INDEX IF NOT EXISTS idx_tenders_deleted_at ON tenders(deleted_at);
