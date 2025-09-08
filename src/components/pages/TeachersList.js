import React from "react";
import { Container, Typography, Grid } from "@mui/material";
import teachers from "../data/teacher";
import TeacherCard from "../TeacherCard";

export default function TeachersList() {
  return (
    <Container sx={{ py:6 }}>
      <Typography variant="h4" gutterBottom>Our Teachers</Typography>
      <Grid container spacing={2}>
        {teachers.map(t=> (
          <Grid item xs={12} sm={6} md={4} key={t.id}>
            <TeacherCard teacher={t} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
