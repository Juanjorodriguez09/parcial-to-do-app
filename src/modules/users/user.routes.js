const express = require('express');
const {
  createUserHandler,
  listUsersHandler,
  getUserByIdHandler,
} = require('./user.controller');

const router = express.Router();

router.post('/', createUserHandler);
router.get('/', listUsersHandler);
router.get('/:id', getUserByIdHandler);

module.exports = router;
