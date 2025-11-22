const { db } = require('../../shared/database/db');

function createTask({ title, description, isCompleted, userId }) {
  const stmt = db.prepare(`
    INSERT INTO tasks (title, description, is_completed, user_id)
    VALUES (?, ?, ?, ?)
  `);
  const result = stmt.run(
    title,
    description ?? null,
    isCompleted ? 1 : 0,
    userId
  );
  return getTaskById(result.lastInsertRowid);
}

function getTaskById(id) {
  const stmt = db.prepare(`
    SELECT
      id,
      title,
      description,
      is_completed AS isCompleted,
      user_id AS userId
    FROM tasks
    WHERE id = ?
  `);
  const row = stmt.get(id);
  if (!row) return null;

  return {
    ...row,
    isCompleted: Boolean(row.isCompleted),
  };
}

function listTasksByUser(userId) {
  const stmt = db.prepare(`
    SELECT
      id,
      title,
      description,
      is_completed AS isCompleted,
      user_id AS userId
    FROM tasks
    WHERE user_id = ?
    ORDER BY id ASC
  `);
  const rows = stmt.all(userId);
  return rows.map((row) => ({
    ...row,
    isCompleted: Boolean(row.isCompleted),
  }));
}

function updateTaskStatus(id, isCompleted) {
  const stmt = db.prepare(`
    UPDATE tasks
    SET is_completed = ?
    WHERE id = ?
  `);
  const result = stmt.run(isCompleted ? 1 : 0, id);
  if (result.changes === 0) return null;
  return getTaskById(id);
}

function deleteTask(id) {
  const stmt = db.prepare(`
    DELETE FROM tasks
    WHERE id = ?
  `);
  const result = stmt.run(id);
  return result.changes > 0;
}

module.exports = {
  createTask,
  getTaskById,
  listTasksByUser,
  updateTaskStatus,
  deleteTask,
};
