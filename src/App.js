import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import {
  AppBar, Toolbar, Typography, IconButton, Drawer,
  List, ListItemButton, ListItemText, Box, Container, Grid, CssBaseline
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { ThemeProvider, createTheme } from "@mui/material/styles";

import Home from "./components/pages/Home";
import CoursesList from "./components/pages/CoursesList";
import CourseDetail from "./components/pages/CourseDetail";
import TeachersList from "./components/pages/TeachersList";
import TeacherProfile from "./components/pages/TeacherProfile";
import About from "./components/pages/About";


const theme = createTheme({
  palette: {
    primary: { main: "#0f172a", contrastText: "#fff" },
    secondary: { main: "#0ea5a4", contrastText: "#081024" },
    background: { default: "#f7fafc", paper: "#fff" },
    info: { main: "#7c3aed" }
  },
});

export default function App() {
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AppBar position="static">
          <Toolbar>
            <IconButton edge="start" color="inherit" onClick={() => setDrawerOpen(true)} sx={{ mr:2 }}>
              <MenuIcon />
            </IconButton>
          
             <Box sx={{ display: "flex", alignItems: "center", flexGrow: 1 }}>
      <img
        src="/CodeBuddy1.png"
        alt="CodeBuddy Logo"
        style={{ height: 60, marginRight: 8 }}
      />
      <Typography variant="h6">CodeBuddy</Typography>
    </Box>
            <Box sx={{ display: { xs: "none", sm: "block" } }}>
              <Link to="/" style={{ color: "inherit", marginRight:16, textDecoration:"none" }}>Home</Link>
              <Link to="/courses" style={{ color: "inherit", marginRight:16, textDecoration:"none" }}>Courses</Link>
              <Link to="/teachers" style={{ color: "inherit", marginRight:16, textDecoration:"none" }}>Teachers</Link>
              <Link to="/about" style={{ color: "inherit", textDecoration:"none" }}>About</Link>
            </Box>
          </Toolbar>
        </AppBar>

        <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)}>
          <Box sx={{ width:260 }} role="presentation" onClick={() => setDrawerOpen(false)}>
            <List>
              <ListItemButton component={Link} to="/"><ListItemText primary="Home" /></ListItemButton>
              <ListItemButton component={Link} to="/courses"><ListItemText primary="Courses" /></ListItemButton>
              <ListItemButton component={Link} to="/teachers"><ListItemText primary="Teachers" /></ListItemButton>
              <ListItemButton component={Link} to="/about"><ListItemText primary="About" /></ListItemButton>
            </List>
          </Box>
        </Drawer>

        <Box component="main" sx={{ minHeight: "70vh" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<CoursesList />} />
            <Route path="/courses/:courseId" element={<CourseDetail />} />
            <Route path="/teachers" element={<TeachersList />} />
            <Route path="/teachers/:teacherId" element={<TeacherProfile />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </Box>

        <Box component="footer" sx={{ py:4, bgcolor: "background.paper", mt:4 }}>
          <Container>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={6}>
                <Typography variant="h6">CodeBuddy</Typography>
                <Typography variant="body2" color="text.secondary">
                  Grow your coding skills with patient teachers and fun projects.
                </Typography>
              </Grid>
              <Grid item xs={12} md={6} sx={{ textAlign: { xs:"left", md: "right" } }}>
                <Typography variant="body2">© {new Date().getFullYear()} CodeBuddy</Typography>
              </Grid>
            </Grid>
          </Container>
        </Box>
      </Router>
    </ThemeProvider>
  );
}
