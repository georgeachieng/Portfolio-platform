import React, { useState } from "react";
import { TextField, Button, Container } from "@mui/material";

function ProjectForm({ addProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !description) return;
    addProject({ title, description, image: image || "https://via.placeholder.com/150" });
    setTitle(""); setDescription(""); setImage("");
  };

  return (
    <Container sx={{ marginTop: "2rem" }}>
      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth label="Title" variant="outlined"
          value={title} onChange={(e) => setTitle(e.target.value)}
          sx={{ marginBottom: "1rem" }}
        />
        <TextField
          fullWidth label="Description" variant="outlined"
          value={description} onChange={(e) => setDescription(e.target.value)}
          sx={{ marginBottom: "1rem" }}
        />
        <TextField
          fullWidth label="Image URL" variant="outlined"
          value={image} onChange={(e) => setImage(e.target.value)}
          sx={{ marginBottom: "1rem" }}
        />
        <Button type="submit" variant="contained" color="primary">Add Project</Button>
      </form>
    </Container>
  );
}

export default ProjectForm;