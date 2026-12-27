-- Migration: Create notifications table for GeM Guardian AI (Phase 7)

CREATE TABLE IF NOT EXISTS notifications (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id),
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(50) NOT NULL
        CHECK (type IN (
            'TENDER_PUBLISHED',
            'TENDER_CLOSED',
            'VENDOR_APPROVED',
            'VENDOR_REJECTED',
            'BID_SUBMITTED',
            'BID_WITHDRAWN',
            'BID_AWARDED',
            'DOCUMENT_UPLOADED',
            'AI_ANALYSIS_COMPLETED',
            'SYSTEM_ANNOUNCEMENT'
        )),
    channel VARCHAR(20) NOT NULL DEFAULT 'IN_APP'
        CHECK (channel IN ('IN_APP', 'EMAIL', 'BOTH')),
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ NULL
);

CREATE INDEX IF NOT EXISTS idx_notifications_user_id
    ON notifications(user_id, created_at DESC) WHERE deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_notifications_unread
    ON notifications(user_id) WHERE is_read = FALSE AND deleted_at IS NULL;
