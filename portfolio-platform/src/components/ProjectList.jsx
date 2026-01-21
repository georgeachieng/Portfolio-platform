import React from "react";
import ProjectCard from "./ProjectCard";
import { Grid, Container } from "@mui/material";

function ProjectList({ projects }) {
  return (
    <Container sx={{ marginTop: "2rem" }}>
      <Grid container spacing={3}>
        {projects.map((p, i) => (
          <Grid item xs={12} sm={6} md={4} key={i}>
            <ProjectCard {...p} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default ProjectList;