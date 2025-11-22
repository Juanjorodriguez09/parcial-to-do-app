const {
  createUserService,
} = require('../../src/modules/users/user.service');
const { initDb, resetDb } = require('../../src/shared/database/db');

describe('Unit: user.service', () => {
  beforeAll(() => {
    initDb();
  });

  beforeEach(() => {
    resetDb();
  });

  it('debe lanzar error si el email es inválido', async () => {
    await expect(
      createUserService({ email: '' })
    ).rejects.toMatchObject({
      message: 'Email is required and must be a string',
      status: 400,
    });
  });

  it('crea un usuario válido', async () => {
    const user = await createUserService({ email: 'test@example.com' });
    expect(user).toHaveProperty('id');
    expect(user.email).toBe('test@example.com');
  });
});
