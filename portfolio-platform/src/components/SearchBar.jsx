import React from "react";
import { TextField, Container } from "@mui/material";

function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <Container sx={{ marginTop: "2rem" }}>
      <TextField
        fullWidth
        label="Search projects..."
        variant="outlined"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </Container>
  );
}

export default SearchBar;