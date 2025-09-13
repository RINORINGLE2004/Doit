// server.js
const express = require('express');
const app = express();

// simple route
app.get('/', (req, res) => {
  res.send('Hello, Express Server is running!');
});

// start server
const PORT = 5000; // you can change the port
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
