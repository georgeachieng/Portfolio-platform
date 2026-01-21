import React from "react";
import { Typography, Container } from "@mui/material";

function Footer() {
  return (
    <Container sx={{ textAlign: "center", marginTop: "2rem", padding: "1rem" }}>
      <Typography variant="body2" color="text.secondary">
        © 2026 Creative Agency. All rights reserved.
      </Typography>
    </Container>
  );
}

export default Footer;