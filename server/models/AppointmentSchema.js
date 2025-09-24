// AppointmentSchema.js
const mongoose = require("mongoose");
const AppointmentSchema = new mongoose.Schema({
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
  patientEmail: { type: String, required: true },
  date: { type: Date, required: true },
});
module.exports = mongoose.model("Appointment", AppointmentSchema);
