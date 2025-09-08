import React from "react";
import { Container, Typography, Button, Box } from "@mui/material";
import { useParams } from "react-router-dom";
import courses from "../data/courses";

export default function CourseDetail() {
  const { courseId } = useParams();
  const course = courses.find(c=>c.id === courseId);

  if(!course) return <Container sx={{ py:6 }}><Typography>Course not found</Typography></Container>;

  return (
    <Container sx={{ py:6 }}>
      <Typography variant="h4">{course.title}</Typography>
      <Typography variant="subtitle1" color="text.secondary" sx={{ mb:2 }}>
        {course.level} • {course.duration}
      </Typography>
      <Typography>{course.description}</Typography>
      <Box sx={{ mt:3 }}>
        <Button variant="contained">Enroll Now</Button>
      </Box>
    </Container>
  );
}
