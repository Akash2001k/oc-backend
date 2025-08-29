import app from './index.js';

const PORT = process.env.PORT || 7000;
app.listen(PORT, () => {
  console.log(`Local server running at http://localhost:${PORT}`);
});