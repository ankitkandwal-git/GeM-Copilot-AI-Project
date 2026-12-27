

CREATE TABLE IF NOT EXISTS tenders (
    id SERIAL PRIMARY KEY,
    tender_number VARCHAR(30) UNIQUE NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    department VARCHAR(255) NOT NULL,
    estimated_value NUMERIC(15,2) NOT NULL
        CHECK (estimated_value > 0),
    bid_start_date TIMESTAMP NOT NULL,
    bid_end_date TIMESTAMP NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'Draft'
        CHECK (
            status IN (
                'Draft',
                'Published',
                'Closed',
                'Cancelled'
            )
        ),

    created_by INTEGER NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL,
    CONSTRAINT fk_created_by
        FOREIGN KEY (created_by)
        REFERENCES users(id)
        ON DELETE RESTRICT
);


CREATE INDEX idx_tender_number
ON tenders(tender_number);

CREATE INDEX idx_tender_status
ON tenders(status);

CREATE INDEX idx_department
ON tenders(department);

CREATE INDEX idx_bid_dates
ON tenders(bid_start_date, bid_end_date);