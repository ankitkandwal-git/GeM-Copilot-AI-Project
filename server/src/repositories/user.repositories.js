const pool = require("../config/db");

// Find user by email
const findUserByEmail = async (email) => {
    const query = `
        SELECT
            u.id,
            u.full_name,
            u.email,
            u.password,
            u.phone,
            u.is_active,
            u.created_at,
            r.id AS role_id,
            r.name AS role_name
        FROM users u
        INNER JOIN roles r
        ON u.role_id = r.id
        WHERE u.email = $1
        LIMIT 1;
    `;

    const { rows } = await pool.query(query, [email]);

    return rows[0] || null;
};

// Find user by ID
const findUserById = async (id) => {
    const query = `
        SELECT
            u.id,
            u.full_name,
            u.email,
            u.phone,
            u.is_active,
            u.created_at,
            r.id AS role_id,
            r.name AS role_name
        FROM users u
        INNER JOIN roles r
        ON u.role_id = r.id
        WHERE u.id = $1
        LIMIT 1;
    `;

    const { rows } = await pool.query(query, [id]);

    return rows[0] || null;
};

// Find role by name
const findRoleByName = async (roleName) => {
    const query = `
        SELECT id, name
        FROM roles
        WHERE name = $1
        LIMIT 1;
    `;

    const { rows } = await pool.query(query, [roleName]);

    return rows[0] || null;
};

// Create new user
const createUser = async ({
    full_name,
    email,
    password,
    phone,
    role_id,
}) => {
    const query = `
        INSERT INTO users
        (
            full_name,
            email,
            password,
            phone,
            role_id
        )
        VALUES
        (
            $1,$2,$3,$4,$5
        )
        RETURNING
            id,
            full_name,
            email,
            phone,
            role_id,
            is_active,
            created_at;
    `;

    const values = [
        full_name,
        email,
        password,
        phone,
        role_id,
    ];

    const { rows } = await pool.query(query, values);

    return rows[0];
};

module.exports = {
    findUserByEmail,
    findUserById,
    findRoleByName,
    createUser,
};