const {
  createUserService,
  listUsersService,
  getUserByIdService,
} = require('./user.service');

async function createUserHandler(req, res, next) {
  try {
    const user = await createUserService(req.body);
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
}

async function listUsersHandler(req, res, next) {
  try {
    const users = await listUsersService();
    res.json(users);
  } catch (err) {
    next(err);
  }
}

async function getUserByIdHandler(req, res, next) {
  try {
    const user = await getUserByIdService(req.params.id);
    res.json(user);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createUserHandler,
  listUsersHandler,
  getUserByIdHandler,
};
