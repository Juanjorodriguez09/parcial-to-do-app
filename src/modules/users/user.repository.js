const { db } = require('../../shared/database/db');


function createUser(email) {
  const stmt = db.prepare(`
    INSERT INTO users (email)
    VALUES (?)
  `);
  const result = stmt.run(email);
  return getUserById(result.lastInsertRowid);
}

function getUserById(id) {
  const stmt = db.prepare(`
    SELECT id, email
    FROM users
    WHERE id = ?
  `);
  return stmt.get(id) || null;
}

function getUserByEmail(email) {
  const stmt = db.prepare(`
    SELECT id, email
    FROM users
    WHERE email = ?
  `);
  return stmt.get(email) || null;
}

function listUsers() {
  const stmt = db.prepare(`
    SELECT id, email
    FROM users
    ORDER BY id ASC
  `);
  return stmt.all();
}

module.exports = {
  createUser,
  getUserById,
  getUserByEmail,
  listUsers,
};
