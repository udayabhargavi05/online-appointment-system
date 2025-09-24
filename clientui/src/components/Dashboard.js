import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
} from "@mui/material";

const Dashboard = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/appointments", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAppointments(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to load appointments");
      }
    };

    fetchAppointments();
  }, []);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" mb={3}>
        My Appointments
      </Typography>

      <Paper sx={{ width: "100%", overflowX: "auto" }}>
        <Table sx={{ minWidth: 750 }} aria-label="appointments table">
          <TableHead>
            <TableRow>
              <TableCell sx={{ width: "25%" }}><b>Doctor Name</b></TableCell>
              <TableCell sx={{ width: "25%" }}><b>Specialization</b></TableCell>
              <TableCell sx={{ width: "25%" }}><b>Appointment Date</b></TableCell>
              <TableCell sx={{ width: "25%" }}><b>Status</b></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {appointments.length > 0 ? (
              appointments.map((appt) => {
                const apptDate = new Date(appt.date);
                return (
                  <TableRow key={appt._id}>
                    <TableCell>{appt.doctorId?.name}</TableCell>
                    <TableCell>{appt.doctorId?.specialization}</TableCell>
                    <TableCell>{apptDate.toLocaleDateString()}</TableCell>
                    <TableCell style={{ color: "green" }}>Confirmed</TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No appointments found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
};

export default Dashboard;
