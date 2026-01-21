import React from "react";
import { Typography, Container } from "@mui/material";

function HeroSection() {
  return (
    <Container sx={{ textAlign: "center", marginTop: "2rem" }}>
      <Typography variant="h3" gutterBottom>
        Showcasing Our Creative Work
      </Typography>
      <Typography variant="subtitle1">
        Explore our past projects and discover how we bring ideas to life.
      </Typography>
    </Container>
  );
}

export default HeroSection;