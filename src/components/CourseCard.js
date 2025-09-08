import React from "react";
import { Card, CardContent, CardActions, Typography, Button, Chip } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function CourseCard({ course }) {
  const navigate = useNavigate();
  return (
    <Card elevation={3} sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <CardContent sx={{ flex: 1 }}>
        <Typography variant="h6" gutterBottom>{course.title}</Typography>
        <Chip label={course.level} size="small" sx={{ mr:1, mb:1 }} />
        <Typography variant="body2" sx={{ mb:1 }}>{course.description}</Typography>
        <Typography variant="caption" color="text.secondary">Duration: {course.duration}</Typography>
      </CardContent>
      <CardActions>
        <Button size="small" onClick={() => navigate(`/courses/${course.id}`)}>View</Button>
        <Button size="small" color="secondary">Enroll</Button>
      </CardActions>
    </Card>
  );
}
