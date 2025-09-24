const express = require("express");
const router = express.Router();
const Patient = require("../models/PatientSchema");
const authMiddleware = require("../middleware/authMiddleware");

// Get logged-in patient profile
router.get("/me", authMiddleware, async (req, res) => {
  res.json(req.patient);
});

// Update logged-in patient profile
router.put("/update", authMiddleware, async (req, res) => {
  try {
    const updatedUser = await Patient.findByIdAndUpdate(
      req.user.id,
      req.body,
      { new: true, runValidators: true }
    ).select("-password");
    res.json(updatedUser);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
