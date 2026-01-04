const express = require('./');
const app = express();

app.get('/', (req, res) => {
  res.send('hello express V4');
});

const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Express server running at http://localhost:${PORT}`);
});
