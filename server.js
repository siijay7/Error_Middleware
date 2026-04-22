const express = require('express');
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Import error middleware
const errorMiddleware = require('./middleware/errorMiddleware');

// PORT
const PORT = 3000;

// ✅ SUCCESS ROUTE
app.get('/success', (req, res) => {
  res.json({
    success: true,
    message: "Everything is working fine!"
  });
});

// ✅ ERROR ROUTE
app.get('/error', (req, res, next) => {
  const err = new Error("This is a forced error!");
  next(err);
});

// ✅ CUSTOM ERROR ROUTE (MOVE THIS UP)
app.get('/custom-error', (req, res, next) => {
  const error = new Error("Custom error occurred!");
  error.status = 400;
  next(error);
});

// ✅ 404 HANDLER (must come AFTER routes)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

// ✅ ERROR MIDDLEWARE (ALWAYS LAST)
app.use(errorMiddleware);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});