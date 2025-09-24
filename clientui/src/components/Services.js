import React from "react";
import { Box, Typography } from "@mui/material";

const services = [
  {
    specialization: "Cardiology",
    description: "Focuses on heart and blood vessels. Includes diagnosis and treatment of heart diseases, hypertension, heart failure, arrhythmias, and preventive cardiac care.",
    color: "#e57373"
  },
  {
    specialization: "Neurology",
    description: "Deals with disorders of the nervous system. Includes treatment for stroke, epilepsy, headaches, multiple sclerosis, Parkinson's disease, and nerve injuries.",
    color: "#64b5f6"
  },
  {
    specialization: "Dermatology",
    description: "Covers skin, hair, and nail health. Treats conditions like acne, eczema, psoriasis, fungal infections, skin cancer screenings, and cosmetic dermatology.",
    color: "#81c784"
  },
  {
    specialization: "Pediatrics",
    description: "Provides medical care for infants, children, and adolescents. Focuses on growth, development, vaccinations, nutrition, and common childhood illnesses.",
    color: "#ffb74d"
  },
  {
    specialization: "Orthopedics",
    description: "Focuses on musculoskeletal system including bones, joints, ligaments, tendons, and muscles. Treats fractures, arthritis, sports injuries, and joint replacement.",
    color: "#ba68c8"
  },
  {
    specialization: "Ophthalmology",
    description: "Deals with eye and vision care. Provides treatments for cataracts, glaucoma, refractive errors, retinal diseases, and conducts eye exams and vision correction.",
    color: "#4db6ac"
  },
  {
    specialization: "Gynecology",
    description: "Focuses on female reproductive health. Covers pregnancy care, menstrual disorders, fertility, menopause management, and screenings for reproductive cancers.",
    color: "#f06292"
  },
  {
    specialization: "ENT (Ear, Nose & Throat)",
    description: "Diagnosis and treatment of ear, nose, and throat conditions. Covers sinus infections, hearing loss, tonsillitis, allergies, and voice disorders.",
    color: "#ff8a65"
  },
  {
    specialization: "Psychiatry",
    description: "Mental health care including diagnosis and treatment of depression, anxiety, bipolar disorder, stress, and counseling for emotional wellbeing.",
    color: "#9575cd"
  },
];

const Services = () => {
  return (
    <Box sx={{ padding: "40px", backgroundColor: "#f9f9f9", minHeight: "100vh" }}>
      <Typography variant="h3" sx={{ textAlign: "center", marginBottom: "30px", color: "#333" }}>
        Our Services
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr" },
          gap: 3,
          justifyItems: "center"
        }}
      >
        {services.map((service, index) => (
          <Box
            key={index}
            sx={{
              width: "100%",
              maxWidth: "320px",
              padding: "20px",
              borderRadius: "12px",
              backgroundColor: service.color,
              color: "#fff",
              boxShadow: "0px 4px 8px rgba(0,0,0,0.1)",
              textAlign: "center",
              transition: "transform 0.3s",
              "&:hover": {
                transform: "translateY(-5px)"
              }
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: "bold", marginBottom: "10px" }}>
              {service.specialization}
            </Typography>
            <Typography variant="body2">{service.description}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default Services;
