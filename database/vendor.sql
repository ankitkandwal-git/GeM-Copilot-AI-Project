-- Migration: Create vendors table for GeM Guardian AI (Phase 3)

CREATE TABLE IF NOT EXISTS vendors (
    id SERIAL PRIMARY KEY,
    vendor_code VARCHAR(50) NOT NULL UNIQUE,
    company_name VARCHAR(255) NOT NULL,
    company_type VARCHAR(100),
    gst_number VARCHAR(15) NOT NULL,
    pan_number VARCHAR(10) NOT NULL,
    msme_number VARCHAR(50),
    startup_india_number VARCHAR(50),
    iso_certificate VARCHAR(100),
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    website VARCHAR(255),
    address TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    country VARCHAR(100) NOT NULL DEFAULT 'India',
    pincode VARCHAR(10) NOT NULL,
    contact_person VARCHAR(150) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'Pending'
        CHECK (status IN ('Pending', 'Approved', 'Rejected', 'Blocked')),
    created_by INTEGER NOT NULL REFERENCES users(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ NULL
);

-- Partial unique indexes so soft-deleted vendors do not block re-registration
CREATE UNIQUE INDEX IF NOT EXISTS uq_vendors_gst_active
    ON vendors(gst_number) WHERE deleted_at IS NULL;

CREATE UNIQUE INDEX IF NOT EXISTS uq_vendors_pan_active
    ON vendors(pan_number) WHERE deleted_at IS NULL;

CREATE UNIQUE INDEX IF NOT EXISTS uq_vendors_email_active
    ON vendors(LOWER(email)) WHERE deleted_at IS NULL;

-- Performance indexes for filtering and ownership checks
CREATE INDEX IF NOT EXISTS idx_vendors_status
    ON vendors(status) WHERE deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_vendors_created_by
    ON vendors(created_by) WHERE deleted_at IS NULL;
