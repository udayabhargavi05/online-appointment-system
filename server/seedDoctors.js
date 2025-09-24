const mongoose = require("mongoose");
const Doctor = require("./models/DoctorSchema");
const doctorsData = require("./data/doctors.json");

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/clinicease", {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(async () => {
  console.log("MongoDB connected");

  // Optional: clear existing doctors
  await Doctor.deleteMany({});

  // Insert doctors from JSON
  for (let doc of doctorsData) {
    await Doctor.create({
      name: doc.name,
      specialization: doc.specialization || doc.speciliazation,
      qualification: doc.qualification,
      experience: doc.experience,
      status: doc.status || "active"
    });
  }

  console.log("Doctors inserted successfully");
  mongoose.disconnect();
}).catch(err => {
  console.error("Error connecting to MongoDB:", err);
});
