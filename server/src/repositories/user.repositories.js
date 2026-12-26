const pool = require('../config/db.js')

const findUserByEmail = async(email) =>{
    const quer = `SELECT u.id,
    u.full_name,
    u.email,
    u.password,
    u.phone,
    u.is_active,
    u.created_at,
    u.id AS role_id,
    r.name AS role_name
    FROM users u INNER JOIN roles r ON
    u.role_id=r.id WHERE u.email =$1 LIMIT 1`
}

const {rows} = await pool.query(query,[id]);
return rows[0] || null;

// find role by name 

const findRoleByName = async(roleName) =>{
    const query = `
    SELECT id,name FROM roles 
    where name=$1 LIMIT 1`;
    const {rows} = await pool.query(query,[roleName]);
    return rows[0] || null;
}