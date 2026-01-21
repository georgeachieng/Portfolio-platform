import React from "react";
import { Card, CardContent, CardMedia, Typography } from "@mui/material";
import styles from "../styles/ProjectCard.module.css";

function ProjectCard({ title, description, image }) {
  return (
    <Card className={styles.card}>
      <CardMedia component="img" height="140" image={image} alt={title} />
      <CardContent>
        <Typography variant="h6">{title}</Typography>
        <Typography variant="body2" color="text.secondary">{description}</Typography>
      </CardContent>
    </Card>
  );
}

export default ProjectCard;