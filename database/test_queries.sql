USE insurance_management;

SELECT * FROM roles;

SELECT id, role_id, full_name, email, is_active, created_at
FROM users;

SELECT * FROM refresh_tokens;

SELECT * FROM clients;

SELECT * FROM insurance_types;

SELECT * FROM policies;

SELECT * FROM claims;

SELECT * FROM payments;

SELECT 
    p.policy_number,
    c.first_name,
    c.last_name,
    it.name AS insurance_type,
    p.premium_amount,
    p.coverage_amount,
    p.status
FROM policies p
JOIN clients c 
ON p.client_id = c.id
JOIN insurance_types it
ON p.insurance_type_id = it.id;
