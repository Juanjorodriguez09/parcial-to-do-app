const express = require('express');
const errorMiddleware = require('./shared/http/errorMiddleware');
const notFoundMiddleware = require('./shared/http/notFoundMiddleware');

const userRoutes = require('./modules/users/user.routes');
const taskRoutes = require('./modules/tasks/task.routes');

function createApp() {
  const app = express();

  app.use(express.json());

  app.get('/health', (req, res) => {
    res.json({ status: 'OK' });
  });

  app.use('/users', userRoutes);  
  app.use('/tasks', taskRoutes);  

  app.use(notFoundMiddleware);

  app.use(errorMiddleware);

  return app;
}

module.exports = { createApp};
