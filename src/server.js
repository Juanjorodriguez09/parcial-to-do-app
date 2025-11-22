const { createApp } = require('./api');
const { initDb } = require('./shared/database/db');

const app = createApp();
const PORT = process.env.PORT || 3000;

initDb();

app.listen(PORT, () => {
  console.log(`API listening on port ${PORT}`);
});
