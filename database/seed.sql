INSERT INTO roles (name, description)
VALUES
('Admin', 'System Administrator'),
('Procurement Officer', 'Manages tender evaluation'),
('Vendor', 'Participates in tenders'),
('Auditor', 'Audits procurement process')
ON CONFLICT (name) DO NOTHING;