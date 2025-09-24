/*const express = require("express");
const router = express.Router();
const doctors = require("../data/doctors.json");
const Doctor = require("../models/DoctorSchema");

// Add dynamic _id to doctors
const doctorsWithId = doctors.map((doc, index) => ({
  ...doc,
  _id: index + 1, // simple incremental ID
  specialization: doc.speciliazation || doc.specialization
}));

// Get all doctors
router.get("/", (req, res) => {
  res.json(doctorsWithId);
});

// Filter doctors by specialization
router.get("/filter", (req, res) => {
  const { specialization } = req.query;
  if (!specialization) return res.json(doctorsWithId);

  const filtered = doctorsWithId.filter(
    (doc) => doc.specialization.toLowerCase() === specialization.toLowerCase()
  );

  res.json(filtered);
});

// Get doctor by ID
router.get("/:id", async (req, res) => {
  try {
    const doctorId = parseInt(req.params.id);
    const doctor = doctorsWithId.find((doc) => doc._id === doctorId);

    if (!doctor) return res.status(404).json({ msg: "Doctor not found" });

    res.json(doctor);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router; */

const express = require("express");
const router = express.Router();
const Doctor = require("../models/DoctorSchema");

// Get all doctors
router.get("/", async (req, res) => {
  try {
    const doctors = await Doctor.find(); // fetch from MongoDB
    res.json(doctors);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// Filter doctors by specialization
router.get("/filter", async (req, res) => {
  const { specialization } = req.query;
  try {
    let doctors;
    if (specialization) {
      doctors = await Doctor.find({
        specialization: { $regex: new RegExp(specialization, "i") }
      });
    } else {
      doctors = await Doctor.find();
    }
    res.json(doctors);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// Get doctor by ID
router.get("/:id", async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id); // MongoDB _id
    if (!doctor) return res.status(404).json({ msg: "Doctor not found" });
    res.json(doctor);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;

