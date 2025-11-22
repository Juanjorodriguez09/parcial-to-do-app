const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, 'todo.sqlite');
const db = new Database(dbPath);

db.pragma('foreign_keys = ON');
function initDb() {
  
  db.prepare('DROP TABLE IF EXISTS tasks').run();
  db.prepare('DROP TABLE IF EXISTS users').run();

  
  db.prepare(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE
    )
  `).run();

  db.prepare(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      is_completed INTEGER NOT NULL DEFAULT 0,
      user_id INTEGER NOT NULL,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `).run();
}



function resetDb() {
  db.prepare('DELETE FROM tasks').run();
  db.prepare('DELETE FROM Users').run();
}

module.exports = {
  db,
  initDb,
  resetDb,
  };
