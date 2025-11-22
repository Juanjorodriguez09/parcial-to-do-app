/* eslint-disable no-unused-vars */
function notFoundMiddleware(req, res, next) {
  res.status(404).json({ error: 'Not found' });
}

module.exports = notFoundMiddleware;
