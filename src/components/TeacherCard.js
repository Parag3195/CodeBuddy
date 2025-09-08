import React from "react";
import { Card, Avatar, Typography, Button, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function TeacherCard({ teacher }) {
  const navigate = useNavigate();
  return (
    <Card elevation={2} sx={{ p:1 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap:2 }}>
        <Avatar sx={{ bgcolor: "secondary.main" }}>
          {teacher.name.split(" ").map(s=>s[0]).slice(0,2).join("")}
        </Avatar>
        <Box sx={{ flex:1 }}>
          <Typography variant="subtitle1">{teacher.name}</Typography>
          <Typography variant="body2" color="text.secondary">{teacher.bio}</Typography>
          <Typography variant="caption" color="text.secondary">Experience: {teacher.experience}</Typography>
        </Box>
        <Button onClick={() => navigate(`/teachers/${teacher.id}`)}>Profile</Button>
      </Box>
    </Card>
  );
}
