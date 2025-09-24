import React, { useEffect, useState } from "react";
import { Box, Typography, TextField, Button, Snackbar, Alert } from "@mui/material";
import axios from "axios";

const Profile = () => {
  const [user, setUser] = useState({
    username: "",
    age: "",
    gender: "",
    role: ""
  });
  const [openSnackbar, setOpenSnackbar] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUser(res.data);
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };
    fetchUser();
  }, []);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleUpdateProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.put(
        "http://localhost:5000/api/auth/update",
        user,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      setUser(res.data);
      setOpenSnackbar(true); // ✅ show popup
    } catch (err) {
      console.error("Error updating profile:", err);
    }
  };

  return (
    <Box
      maxWidth={500}
      mx="auto"
      mt={10}
      p={3}
      border="1px solid #ccc"
      borderRadius={2}
      boxShadow={2}
    >
      <Typography variant="h5" mb={2} textAlign="center">
        Profile
      </Typography>

      <TextField
        label="Username"
        name="username"
        fullWidth
        margin="normal"
        value={user.username}
        onChange={handleChange}
      />

      <TextField
        label="Age"
        name="age"
        fullWidth
        margin="normal"
        value={user.age}
        onChange={handleChange}
      />

      <TextField
        label="Gender"
        name="gender"
        fullWidth
        margin="normal"
        value={user.gender}
        onChange={handleChange}
      />

      <TextField
        label="Role"
        name="role"
        fullWidth
        margin="normal"
        value={user.role}
        onChange={handleChange}
      />

      <Button
        variant="contained"
        color="primary"
        fullWidth
        sx={{ mt: 2 }}
        onClick={handleUpdateProfile}
      >
        Update Profile
      </Button>

      {/* ✅ Snackbar for popup */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert onClose={() => setOpenSnackbar(false)} severity="success" sx={{ width: "100%" }}>
          Profile updated successfully!
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Profile;
