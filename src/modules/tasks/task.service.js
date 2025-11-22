const {
  createTask,
  listTasksByUser,
  updateTaskStatus,
  deleteTask,
  getTaskById,
} = require('./task.repository');

const { getUserById } = require('../users/user.repository');

function validateTitle(title) {
  if (!title || typeof title !== 'string') {
    const err = new Error('Title is required and must be a string');
    err.status = 400;
    throw err;
  }
}

async function createTaskService(payload) {
  const { title, description, isCompleted = false, userId } = payload;

  validateTitle(title);

  const numericUserId = Number(userId);
  if (isNaN(numericUserId) || numericUserId <= 0) {
    const err = new Error('Invalid userId');
    err.status = 400;
    throw err;
  }

  const user = getUserById(numericUserId);
  if (!user) {
    const err = new Error('User not found');
    err.status = 404;
    throw err;
  }

  return createTask({
    title,
    description,
    isCompleted: Boolean(isCompleted),
    userId: numericUserId,
  });
}

async function listTasksByUserService(userId) {
  const numericUserId = Number(userId);
  if (isNaN(numericUserId) || numericUserId <= 0) {
    const err = new Error('Invalid userId');
    err.status = 400;
    throw err;
  }

  const user = getUserById(numericUserId);
  if (!user) {
    const err = new Error('User not found');
    err.status = 404;
    throw err;
  }

  return listTasksByUser(numericUserId);
}

async function updateTaskStatusService(id, isCompleted) {
  const numericId = Number(id);
  if (isNaN(numericId) || numericId <= 0) {
    const err = new Error('Invalid task id');
    err.status = 400;
    throw err;
  }

  const updated = updateTaskStatus(numericId, Boolean(isCompleted));
  if (!updated) {
    const err = new Error('Task not found');
    err.status = 404;
    throw err;
  }

  return updated;
}

async function deleteTaskService(id) {
  const numericId = Number(id);
  if (isNaN(numericId) || numericId <= 0) {
    const err = new Error('Invalid task id');
    err.status = 400;
    throw err;
  }

  const deleted = deleteTask(numericId);
  if (!deleted) {
    const err = new Error('Task not found');
    err.status = 404;
    throw err;
  }
}

async function getTaskByIdService(id) {
  const numericId = Number(id);
  if (isNaN(numericId) || numericId <= 0) {
    const err = new Error('Invalid task id');
    err.status = 400;
    throw err;
  }

  const task = getTaskById(numericId);
  if (!task) {
    const err = new Error('Task not found');
    err.status = 404;
    throw err;
  }

  return task;
}

module.exports = {
  createTaskService,
  listTasksByUserService,
  updateTaskStatusService,
  deleteTaskService,
  getTaskByIdService,
};
