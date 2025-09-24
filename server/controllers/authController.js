const Patient = require('../models/PatientSchema');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const authMiddleware = require("../middleware/authMiddleware");

// check appointments for logged in user
router.get("/my-appointments", authMiddleware, async (req, res) => {
  try {
    const appointments = await Appointment.find({ userId: req.user.id })
      .populate("doctorId");
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching appointments" });
  }
});

module.exports = router;
// Registering if done done earlier
router.post("/register", async (req, res) => {
  try {
    const { username, password, age, gender } = req.body; 
    const existingPatient = await Patient.findOne({ username });
    if (existingPatient) return res.status(400).json({ msg: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newPatient = new Patient({
      username,
      password: hashedPassword,
      age: age || null,     
      gender: gender || "",   
    });

    await newPatient.save();
    res.status(201).json({ msg: "User registered successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});


exports.login = async (req, res) => {
  const { username, password } = req.body;

  let patient = await Patient.findOne({ username });
  if (!patient) return res.status(400).json({ msg: "Invalid username" });

  const isMatch = await bcrypt.compare(password, patient.password);
  if (!isMatch) return res.status(400).json({ msg: "Invalid password" });

  const token = jwt.sign({ id: patient._id, username: patient.username }, process.env.SECRET_KEY, { expiresIn: "7d" });
  res.json({ token });
};
