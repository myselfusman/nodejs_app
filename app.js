import express from 'express';

const app = express();
const PORT = 3000;
const HOST = '0.0.0.0'; // Listen on all network interfaces

// Simple route
app.get('/', (req, res) => {
  res.send('Hello, Node.js demo app is running!');
});

// Start server
app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
