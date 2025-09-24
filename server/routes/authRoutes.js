const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Patient = require("../models/PatientSchema");
const authMiddleware = require("../middleware/authMiddleware");

const SECRET_KEY = process.env.SECRET_KEY || "your_secret_key";

// Register
router.post("/register", async (req, res) => {
  try {
    const { username, password, age, gender, role } = req.body;

    const existingPatient = await Patient.findOne({ username });
    if (existingPatient) return res.status(400).json({ msg: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newPatient = new Patient({
      username,
      password: hashedPassword,
      age,
      gender,
      role: role || "patient",
    });

    await newPatient.save();

    res.status(201).json({ msg: "User registered successfully", patient: newPatient });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const patient = await Patient.findOne({ username });
    if (!patient) return res.status(400).json({ msg: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, patient.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    // 👇 Wrap the user id inside `user` object
    const payload = {
      user: { id: patient._id, username: patient.username }
    };

    const token = jwt.sign(payload, SECRET_KEY, { expiresIn: "1h" });

    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// Get current logged-in user details
router.get("/me", authMiddleware, async (req, res) => {
  try {
    const patient = await Patient.findById(req.user.id).select("-password"); // exclude password
    if (!patient) return res.status(404).json({ msg: "User not found" });
    res.json(patient);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// Update profile pic
router.put("/profile-pic", authMiddleware, async (req, res) => {
  try {
    const { profilePic } = req.body;
    const patient = await Patient.findByIdAndUpdate(
      req.user.id,
      { profilePic },
      { new: true }
    ).select("-password");
    res.json(patient);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// Update profile (username, age, gender, role)
router.put("/update", authMiddleware, async (req, res) => {
  try {
    const { username, age, gender, role } = req.body;

    const updatedPatient = await Patient.findByIdAndUpdate(
      req.user.id,
      { username, age, gender, role },
      { new: true } // return updated doc
    ).select("-password");

    if (!updatedPatient) {
      return res.status(404).json({ msg: "User not found" });
    }

    res.json(updatedPatient);
  } catch (err) {
    console.error("Error updating profile:", err);
    res.status(500).json({ msg: "Server error" });
  }
});


module.exports = router;
