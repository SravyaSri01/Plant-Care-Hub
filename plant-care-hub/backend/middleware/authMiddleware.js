const asyncHandler = require('express-async-handler');
const { verifyToken } = require('../utils/jwtUtils');
const User = require('../models/userModel');

/**
 * Protect middleware.
 * Expects: Authorization: Bearer <token>
 * Attaches req.user if valid.
 */
const protect = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401);
    throw new Error('Not authorised — no token provided');
  }

  const token = authHeader.split(' ')[1];

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch (err) {
    res.status(401);
    throw new Error('Not authorised — token invalid or expired');
  }

  const user = await User.findById(decoded.id);
  if (!user) {
    res.status(401);
    throw new Error('Not authorised — user no longer exists');
  }

  req.user = user;
  next();
});

module.exports = { protect };
