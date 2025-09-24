const mongoose = require('mongoose');

const PatientSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  age: { type: Number },
  gender: { type: String },
  role: { type: String, default: "patient" }
});

module.exports = mongoose.model("Patient", PatientSchema);