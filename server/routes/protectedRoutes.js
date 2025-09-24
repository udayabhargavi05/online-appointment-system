const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key";

// Middleware to check token
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ msg: "No token provided" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // attach decoded info to request
    next();
  } catch (err) {
    return res.status(401).json({ msg: "Invalid token" });
  }
};

// Example protected route
router.get("/", authMiddleware, (req, res) => {
  res.json({ msg: "Protected data accessed", user: req.user });
});

module.exports = router;
