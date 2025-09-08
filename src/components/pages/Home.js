import React from "react";
import { Container, Grid, Typography, Box, Button } from "@mui/material";
import { Link } from "react-router-dom";
import  courses  from "../data/courses";   // make sure you created this file
import CourseCard from "../CourseCard";

export default function Home() {
  return (
    <Container sx={{ py: 6 }}>
      <Grid container spacing={4} alignItems="center">
        {/* Hero Section */}
        <Grid item xs={12} md={6}>
          <Typography variant="h3" gutterBottom>
            CodeBuddy — Learn to build, play & create
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 3 }}>
            Friendly courses for kids & adults — hands-on projects, small batches
            and caring teachers.
          </Typography>
          <Box sx={{ display: "flex", gap: 2 }}>
            <Link to="/courses" style={{ textDecoration: "none" }}>
              <Button variant="contained">Explore Courses</Button>
            </Link>
            <Link to="/teachers" style={{ textDecoration: "none" }}>
              <Button variant="outlined">Meet Teachers</Button>
            </Link>
          </Box>
        </Grid>

        {/* Featured Courses */}
        <Grid item xs={12}>
          <Typography variant="h4" gutterBottom>
            Featured Courses
          </Typography>
          <Grid container spacing={2}>
            {courses.slice(0, 3).map((course, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <CourseCard course={course} />
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>
    </Container>
  );
}
