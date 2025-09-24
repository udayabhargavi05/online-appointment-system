import React from "react";
import { Box, Typography, Button, Grid, Card, CardContent } from "@mui/material";
import heroImage from "./doctor1.jpeg"; 
const Home = () => {
  return (
    <Box sx={{ padding: "3rem", backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
  
      <Grid container spacing={4} alignItems="center" justifyContent="center">
        <Grid item xs={12} md={6}>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            Get Your Health Checked, Anytime, Anywhere!
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" gutterBottom>
            Book appointments with top doctors and take control of your well-being.
          </Typography>
          <Button
            variant="contained"
            color="primary"
            size="large"
            sx={{ mt: 2 }}
            onClick={() => window.location.href = "/login"}
          >
            Book Appointment
          </Button>
        </Grid>
        <Grid item xs={12} md={6}>
          <Box
            component="img"
            src={heroImage}
            alt="Customer booking appointment"
            sx={{ width: "100%", borderRadius: 2, boxShadow: 3 }}
          />
        </Grid>
      </Grid>

      
      <Box sx={{ mt: 8 }}>
        <Typography variant="h4" fontWeight="bold" textAlign="center" gutterBottom>
          Why Choose Us?
        </Typography>
        <Grid container spacing={4} justifyContent="center" sx={{ mt: 2 }}>
          <Grid item xs={12} md={4}>
            <Card sx={{ textAlign: "center", p: 3, boxShadow: 3 }}>
              <CardContent>
                <Typography variant="h5" fontWeight="bold">
                  5000+
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Patients Treated
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ textAlign: "center", p: 3, boxShadow: 3 }}>
              <CardContent>
                <Typography variant="h5" fontWeight="bold">
                  50+
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Expert Doctors
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ textAlign: "center", p: 3, boxShadow: 3 }}>
              <CardContent>
                <Typography variant="h5" fontWeight="bold">
                  100%
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Satisfaction Guarantee
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default Home;
