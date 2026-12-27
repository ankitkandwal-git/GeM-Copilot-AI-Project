-- Migration: Create bids table for GeM Guardian AI (Phase 4)

CREATE TABLE IF NOT EXISTS bids (
    id SERIAL PRIMARY KEY,
    bid_number VARCHAR(50) NOT NULL UNIQUE,
    tender_id INTEGER NOT NULL REFERENCES tenders(id),
    vendor_id INTEGER NOT NULL REFERENCES vendors(id),
    quoted_amount NUMERIC(15, 2) NOT NULL CHECK (quoted_amount > 0),
    delivery_days INTEGER NOT NULL CHECK (delivery_days > 0),
    technical_proposal TEXT NOT NULL,
    financial_proposal TEXT NOT NULL,
    remarks TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'Draft'
        CHECK (status IN ('Draft', 'Submitted', 'Withdrawn', 'Rejected', 'Shortlisted', 'Awarded')),
    submitted_at TIMESTAMPTZ NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ NULL
);

-- One active (non-deleted) bid per vendor per tender
CREATE UNIQUE INDEX IF NOT EXISTS uq_bids_tender_vendor_active
    ON bids(tender_id, vendor_id) WHERE deleted_at IS NULL;

-- Performance indexes
CREATE INDEX IF NOT EXISTS idx_bids_vendor_id ON bids(vendor_id) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_bids_tender_id ON bids(tender_id) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_bids_status ON bids(status) WHERE deleted_at IS NULL;
