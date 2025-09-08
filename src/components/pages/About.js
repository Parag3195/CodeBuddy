import React from "react";
import { Container, Typography } from "@mui/material";

export default function About() {
  return (
    <Container sx={{ py:6 }}>
      <Typography variant="h4" gutterBottom>About CodeBuddy</Typography>
      <Typography color="text.secondary" sx={{ mb:2 }}>
        CodeBuddy is an online tutoring platform focused on friendly, project-driven lessons for both kids and adults.
      </Typography>
      <Typography>
        We emphasize small batches, practical projects and a supportive learning environment.
      </Typography>
    </Container>
  );
}
