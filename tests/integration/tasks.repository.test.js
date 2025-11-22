const { initDb, resetDb } = require('../../src/shared/database/db');
const {
  createUser,
} = require('../../src/modules/users/user.repository');
const {
  createTask,
  listTasksByUser,
} = require('../../src/modules/tasks/task.repository');

describe('Integration: tasks repository + sqlite', () => {
  beforeAll(() => {
    initDb();
  });

  beforeEach(() => {
    resetDb();
  });

  it('crea y lista tareas para un usuario', () => {
    const user = createUser('repo@test.com');

    createTask({
      title: 'Test task 1',
      description: 'desc 1',
      isCompleted: false,
      userId: user.id,
    });

    createTask({
      title: 'Test task 2',
      description: 'desc 2',
      isCompleted: true,
      userId: user.id,
    });

    const tasks = listTasksByUser(user.id);
    expect(tasks.length).toBe(2);
    expect(tasks[0]).toHaveProperty('title', 'Test task 1');
  });
});
