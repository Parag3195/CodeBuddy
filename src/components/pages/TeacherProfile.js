import React from "react";
import { Container, Typography, Avatar, Box } from "@mui/material";
import { useParams } from "react-router-dom";
import teachers from "../data/teacher";

export default function TeacherProfile() {
  const { teacherId } = useParams();
  const teacher = teachers.find(t=>t.id === teacherId);

  if(!teacher) return <Container sx={{ py:6 }}><Typography>Teacher not found</Typography></Container>;

  return (
    <Container sx={{ py:6 }}>
      <Box sx={{ display:'flex', gap:3, alignItems:'center' }}>
        <Avatar sx={{ width:96, height:96, bgcolor:'secondary.main' }}>
          {teacher.name.split(" ").map(s=>s[0]).slice(0,2).join("")}
        </Avatar>
        <Box>
          <Typography variant="h5">{teacher.name}</Typography>
          <Typography color="text.secondary">{teacher.bio}</Typography>
          <Typography variant="caption">Subjects: {teacher.subjects.join(', ')}</Typography>
        </Box>
      </Box>
      <Box sx={{ mt:4 }}>
        <Typography variant="h6">About</Typography>
        <Typography>{teacher.bio} With {teacher.experience} of teaching & industry experience.</Typography>
      </Box>
    </Container>
  );
}
