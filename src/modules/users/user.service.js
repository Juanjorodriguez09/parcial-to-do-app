const {
  createUser,
  getUserById,
  getUserByEmail,
  listUsers,
} = require('./user.repository');

function validateEmail(email) {
  if (!email || typeof email !== 'string') {
    const err = new Error('Email is required and must be a string');
    err.status = 400;
    throw err;
  }

  if (!email.includes('@')) {
    const err = new Error('Invalid email format');
    err.status = 400;
    throw err;
  }
}



async function createUserService(payload) {
  const { email } = payload;
  validateEmail(email);

  const existing = getUserByEmail(email);
  if (existing) {
    const err = new Error('User with this email already exists');
    err.status = 409;
    throw err;
  }

  return createUser(email);
}

async function listUsersService() {
  return listUsers();
}

async function getUserByIdService(id) {
  const numericId = Number(id);
  if (isNaN(numericId) || numericId <= 0) {
    const err = new Error('Invalid user id');
    err.status = 400;
    throw err;
  }

  const user = getUserById(numericId);
  if (!user) {
    const err = new Error('User not found');
    err.status = 404;
    throw err;
  }

  return user;
}

module.exports = {
  createUserService,
  listUsersService,
  getUserByIdService,
};
