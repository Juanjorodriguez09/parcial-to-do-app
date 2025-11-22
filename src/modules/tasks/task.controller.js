const {
  createTaskService,
  listTasksByUserService,
  updateTaskStatusService,
  deleteTaskService,
} = require('./task.service');

async function createTaskHandler(req, res, next) {
  try {
    const task = await createTaskService(req.body);
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
}

async function listTasksByUserHandler(req, res, next) {
  try {
    const tasks = await listTasksByUserService(req.params.userId);
    res.json(tasks);
  } catch (err) {
    next(err);
  }
}

async function updateTaskStatusHandler(req, res, next) {
  try {
    const { isCompleted } = req.body;
    const task = await updateTaskStatusService(req.params.id, isCompleted);
    res.json(task);
  } catch (err) {
    next(err);
  }
}

async function deleteTaskHandler(req, res, next) {
  try {
    await deleteTaskService(req.params.id);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createTaskHandler,
  listTasksByUserHandler,
  updateTaskStatusHandler,
  deleteTaskHandler,
};
