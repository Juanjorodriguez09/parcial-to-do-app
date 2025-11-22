const request = require('supertest');
const { createApp } = require('../../src/api');
const { initDb, resetDb } = require('../../src/shared/database/db');

describe('E2E: TODO API flow', () => {
  let app;

  beforeAll(() => {
    initDb();
    app = createApp();
  });

  beforeEach(() => {
    resetDb();
  });

  it('flujo completo: crear usuario, crear tareas, listar, actualizar estado y eliminar', async () => {
    const userRes = await request(app)
      .post('/users')
      .send({ email: 'user@example.com' });

    expect(userRes.statusCode).toBe(201);
    const userId = userRes.body.id;

    const taskRes = await request(app)
      .post('/tasks')
      .send({
        title: 'Tarea 1',
        description: 'Desc',
        userId: userId,
      });

    expect(taskRes.statusCode).toBe(201);
    const taskId = taskRes.body.id;

    const listRes = await request(app).get('/tasks/user/' + userId);
    expect(listRes.statusCode).toBe(200);
    expect(listRes.body.length).toBe(1);

    const patchRes = await request(app)
      .patch('/tasks/' + taskId + '/status')
      .send({ isCompleted: true });

    expect(patchRes.statusCode).toBe(200);
    expect(patchRes.body.isCompleted).toBe(true);

    const delRes = await request(app).delete('/tasks/' + taskId);
    expect(delRes.statusCode).toBe(204);

    const listAfterDelete = await request(app).get('/tasks/user/' + userId);
    expect(listAfterDelete.statusCode).toBe(200);
    expect(listAfterDelete.body.length).toBe(0);
  });
});
