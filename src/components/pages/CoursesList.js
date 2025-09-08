import React from "react";
import { Container, Typography, Grid } from "@mui/material";
import courses from "../data/courses";
import CourseCard from "../CourseCard";

export default function CoursesList() {
  return (
    <Container sx={{ py:6 }}>
      <Typography variant="h4" gutterBottom>Courses</Typography>
      <Grid container spacing={3}>
        {courses.map(c=> (
          <Grid item xs={12} sm={6} md={4} key={c.id}>
            <CourseCard course={c} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
