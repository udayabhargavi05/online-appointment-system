require("dotenv").config();
const express = require("express");
const dbconnect = require("./db/connectdb.js");
const cors = require("cors");

// Import routes
const patientRoutes = require("./routes/PatientRoutes.js");
const doctorRoutes = require("./routes/DoctorRoutes.js");
const appointmentRoutes = require("./routes/AppointmentRoutes.js");
const authRoutes = require("./routes/authRoutes.js");
const protectedRoutes = require("./routes/protectedRoutes");
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/protected", protectedRoutes);
// Connect Database
dbconnect();

const feedbackRoutes = require("./routes/feedbackRoutes");
app.use("/api/feedback", feedbackRoutes);


// Routes
app.use("/api/auth", authRoutes);                 // Normal login & register
app.use("/api/patients", patientRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/appointments", appointmentRoutes);

// Root route
app.get("/", (req, res) => {
  res.send("Doctor Appointment Booking API is running...");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
