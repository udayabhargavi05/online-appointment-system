import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  TextField,
  Button,
  MenuItem,
  Snackbar,
  Alert,
} from "@mui/material";
import axios from "axios";

const DoctorBooking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [timeSlots, setTimeSlots] = useState([]);

  // Snackbar state
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };
  const handleCloseSnackbar = () => setSnackbar({ ...snackbar, open: false });

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/doctors/${id}`);
        setDoctor(res.data);
      } catch (err) {
        console.error(err);
        showSnackbar("Doctor not found", "error");
        navigate("/doctors");
      }
    };
    if (id) fetchDoctor();
  }, [id, navigate]);

  useEffect(() => {
    if (!date) return;

    const slots = [];
    const start = new Date(`${date}T09:00:00`);
    const end = new Date(`${date}T21:00:00`);
    const now = new Date();

    for (let t = new Date(start); t <= end; t.setMinutes(t.getMinutes() + 30)) {
      if (date === now.toISOString().split("T")[0] && t < now) continue;
      slots.push(t.toTimeString().slice(0, 5));
    }

    setTimeSlots(slots);
    setTime("");
  }, [date]);

  const handleBooking = async () => {
    if (!email || !date || !time) {
      showSnackbar("Please fill all fields", "warning");
      return;
    }

    // Check doctor status before booking
    if (doctor.status === "inactive") {
      showSnackbar("This doctor is currently inactive", "warning");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "http://localhost:5000/api/appointments",
        { doctorId: doctor._id, patientEmail: email, date, time },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      showSnackbar(res.data.msg, "success");
      setTimeout(() => navigate("/appointments"), 1500); // navigate after showing message
    } catch (err) {
      console.error(err);
      showSnackbar(err.response?.data?.msg || "Failed to book appointment", "error");
    }
  };

  if (!doctor) return <p>Loading doctor details...</p>;

  return (
    <Box
      sx={{
        maxWidth: 500,
        mx: "auto",
        mt: 5,
        p: 3,
        border: "1px solid #ccc",
        borderRadius: 2,
      }}
    >
      <Typography variant="h5" mb={2}>
        Book Appointment with {doctor.name}
      </Typography>

      <TextField
        label="Email"
        fullWidth
        margin="normal"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <TextField
        label="Select Date"
        type="date"
        fullWidth
        margin="normal"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        InputLabelProps={{ shrink: true }}
      />
      <TextField
        select
        label="Select Time"
        fullWidth
        margin="normal"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        disabled={!date}
      >
        {timeSlots.length > 0 ? (
          timeSlots.map((slot) => (
            <MenuItem key={slot} value={slot}>
              {slot}
            </MenuItem>
          ))
        ) : (
          <MenuItem disabled>No available slots</MenuItem>
        )}
      </TextField>

      <Button
        variant="contained"
        color="primary"
        fullWidth
        sx={{ mt: 2 }}
        onClick={handleBooking}
      >
        Confirm Booking
      </Button>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default DoctorBooking;
