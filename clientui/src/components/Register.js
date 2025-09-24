import React, { useState } from "react";
import { Box, TextField, Button, Typography } from "@mui/material";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const payload = { username, password, age, gender };
      const res = await axios.post("http://localhost:5000/api/auth/register", payload);

      console.log("Registered:", res.data);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.msg || "Registration failed");
      console.error(err);
    }
  };

  return (
    <Box maxWidth={400} mx="auto" mt={10} p={3} border="1px solid #ccc" borderRadius={2} boxShadow={2}>
      <Typography variant="h5" mb={2} textAlign="center">Register</Typography>
      {error && <Typography color="error" mb={2} textAlign="center">{error}</Typography>}

      <form onSubmit={handleRegister}>
        <TextField label="Username" fullWidth margin="normal" value={username} onChange={e => setUsername(e.target.value)} required />
        <TextField label="Password" type="password" fullWidth margin="normal" value={password} onChange={e => setPassword(e.target.value)} required />
        <TextField label="Age" type="number" fullWidth margin="normal" value={age} onChange={e => setAge(e.target.value)} required />
        <TextField label="Gender" fullWidth margin="normal" value={gender} onChange={e => setGender(e.target.value)} required />

        <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>Register</Button>
      </form>

      <Typography mt={2} textAlign="center">
        Already have an account? <Link to="/login">Login here</Link>
      </Typography>
    </Box>
  );
};

export default Register;
