/*const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const doctorSchema = new mongoose.Schema({
    image: { type: String },  
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  gender: { type: String, enum: ["Male", "Female", "Other","Polygender"] },
  specialization: { type: String, required: true },
  qualification: { type: String },
  experience: { type: Number },
  availability: [
    {
       type: mongoose.Schema.Types.Mixed, // can accept string or array
    default: []
    },
  ],
  status: { type: String, default: "Active" },
}, { timestamps: true });

// Optional: hash password before saving
doctorSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

module.exports = mongoose.model("Doctor", doctorSchema);
*/

const mongoose = require("mongoose");

const DoctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  specialization: { type: String, required: true },
  qualification: String,
  experience: Number,
  status: { type: String, default: "active" },
  profilePic: String
});

module.exports = mongoose.model("Doctor", DoctorSchema);
