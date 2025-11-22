const express = require('express');
const {
  createTaskHandler,
  listTasksByUserHandler,
  updateTaskStatusHandler,
  deleteTaskHandler,
} = require('./task.controller');

const router = express.Router();

// Crear tarea
router.post('/', createTaskHandler);

// Listar tareas para usuaorio
router.get('/user/:userId', listTasksByUserHandler);

// Actualizar estado 
router.patch('/:id/status', updateTaskStatusHandler);

// Eliminar tarea
router.delete('/:id', deleteTaskHandler);

module.exports = router;
