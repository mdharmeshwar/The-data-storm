const express = require('express');

function authRouter() {
  const router = express.Router();

  router.post('/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    res.status(200).json({
      token: 'mock-jwt-token-123456789',
      user: {
        email
      }
    });
  });

  return router;
}

module.exports = authRouter;
