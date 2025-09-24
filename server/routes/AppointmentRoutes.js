/*const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const Appointment = require('../models/AppointmentSchema');
const doctors = require('../data/doctors.json'); // JSON file
const nodemailer = require('nodemailer');
const QRCode = require('qrcode');

// Add dynamic _id to doctors (same as doctorRoutes)
const doctorsWithId = doctors.map((doc, index) => ({
  ...doc,
  _id: index + 1,
  specialization: doc.speciliazation || doc.specialization
}));

// Create appointment
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { doctorId, date, patientEmail } = req.body;
    const patientId = req.user.id;

    // Find doctor from JSON
    const doctor = doctorsWithId.find(doc => doc._id === parseInt(doctorId));
    if (!doctor) return res.status(404).json({ msg: 'Doctor not found' });

    // Check doctor status
    if (doctor.status.toLowerCase() !== 'active') {
      return res.status(400).json({ msg: 'Doctor is unavailable at this time' });
    }

    // Create appointment in DB
    const appointment = new Appointment({
      doctorId,
      patientId,
      patientEmail,
      date
    });
    await appointment.save();

    // Generate QR code
    const qrData = `Doctor: ${doctor.name}\nSpecialization: ${doctor.specialization}\nDate: ${date}\nPatient Email: ${patientEmail}`;
    const qrCodeUrl = await QRCode.toDataURL(qrData);

    // Send email
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: patientEmail,
      subject: 'Appointment Confirmation',
      html: `
        <h3>Appointment Confirmed!</h3>
        <p>Doctor: ${doctor.name}</p>
        <p>Specialization: ${doctor.specialization}</p>
        <p>Date: ${new Date(date).toLocaleString()}</p>
        <img src="${qrCodeUrl}" alt="QR Code"/>
      `
    };

    await transporter.sendMail(mailOptions);

    res.json({ msg: 'Appointment booked successfully', appointment });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error', error: err.message });
  }
});
THIS IS LIKE WHEN YOU ONLY HAVE INT THE FROM OF .json BUT NOT IN MONGODB
module.exports = router;*/

const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const Appointment = require("../models/AppointmentSchema");
const Doctor = require("../models/DoctorSchema");
const Patient = require("../models/PatientSchema");
const nodemailer = require("nodemailer");
const QRCode = require("qrcode");

// Create appointment
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { doctorId, date, patientEmail } = req.body;
    const patientId = req.user.id;

    // Validate doctor
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) return res.status(404).json({ msg: "Doctor not found" });
    if (doctor.status.toLowerCase() !== "active")
      return res.status(400).json({ msg: "Doctor is unavailable at this time" });

    // Create appointment
    const appointment = new Appointment({
      doctorId,
      patientId,
      patientEmail,
      date,
    });
    await appointment.save();

   
    // Send email
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: patientEmail,
      subject: "Appointment Confirmation",
      html: `
        <h3>Appointment Confirmed!</h3>
        <p><strong>Doctor:</strong> ${doctor.name}</p>
        <p><strong>Specialization:</strong> ${doctor.specialization}</p>
        <p><strong>Date:</strong> ${Date(date).toLocaleString()}</p>
      
      `,
    };

    await transporter.sendMail(mailOptions);

    res.json({ msg: "Appointment booked successfully", appointment });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// Get all appointments of logged-in user
router.get("/", authMiddleware, async (req, res) => {
  try {
    const appointments = await Appointment.find({ patientId: req.user.id }).populate(
      "doctorId",
      "name specialization"
    );
    res.json(appointments);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;

