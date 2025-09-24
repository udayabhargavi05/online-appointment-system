import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Box, TextField, Snackbar, Alert } from "@mui/material";
import { useNavigate } from "react-router-dom";

const DoctorDetails = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [nameFilter, setNameFilter] = useState("");
  const [specFilter, setSpecFilter] = useState("");
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "warning" });

  const navigate = useNavigate();

  const showSnackbar = (message, severity = "warning") => {
    setSnackbar({ open: true, message, severity });
  };
  const handleCloseSnackbar = () => setSnackbar({ ...snackbar, open: false });

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/doctors");
        setDoctors(res.data);
      } catch (err) {
        console.error("Error fetching doctors:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesName = doctor.name.toLowerCase().includes(nameFilter.toLowerCase());
    const matchesSpec = doctor.specialization.toLowerCase().includes(specFilter.toLowerCase());
    return matchesName && matchesSpec;
  });

  return (
    <Box p={4} sx={{ backgroundColor: "#fff", minHeight: "100vh" }}>
      <h2 style={{ textAlign: "center", color: "#333", marginBottom: "30px" }}>Our Doctors</h2>

      <Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap", justifyContent: "center" }}>
        <TextField
          label="Name"
          variant="outlined"
          size="small"
          sx={{ width: 200 }}
          value={nameFilter}
          onChange={(e) => setNameFilter(e.target.value)}
        />
        <TextField
          label="Specialization"
          variant="outlined"
          size="small"
          sx={{ width: 200 }}
          value={specFilter}
          onChange={(e) => setSpecFilter(e.target.value)}
        />
      </Box>

      {loading ? (
        <p style={{ textAlign: "center" }}>Loading doctors...</p>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", justifyContent: "center" }}>
          {filteredDoctors.map((doctor, index) => (
            <motion.div
              key={doctor._id || index}
              style={{
                border: "1px solid #ccc",
                padding: "15px",
                width: "280px",
                backgroundColor: "#fff",
                borderRadius: "8px",
                textAlign: "center",
              }}
            >
              <img
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.name)}&background=random&color=fff&size=150`}
                alt={doctor.name}
                style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "4px", marginBottom: "10px" }}
              />
              <h3>{doctor.name}</h3>
              <p><strong>Specialization:</strong> {doctor.specialization}</p>
              <p><strong>Qualification:</strong> {doctor.qualification}</p>
              <p><strong>Experience:</strong> {doctor.experience} years</p>
              <p><strong>Status:</strong> {doctor.status}</p>

              <button
                onClick={() => {
                  if (doctor.status.toLowerCase() !== "active") {
                    showSnackbar("Sorry, this doctor is currently unavailable!", "warning");
                  } else {
                    const token = localStorage.getItem("token");
                    if (!token) {
                      showSnackbar("Please login first to book an appointment", "error");
                      setTimeout(() => navigate("/login"), 1000);
                    } else {
                      navigate(`/book/${doctor._id}`);
                    }
                  }
                }}
                style={{
                  marginTop: '10px',
                  padding: '8px 12px',
                  backgroundColor: '#3f51b5',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  width: '100%'
                }}
              >
                Book Appointment
              </button>
            </motion.div>
          ))}
        </div>
      )}

      
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} variant="filled">
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default DoctorDetails;