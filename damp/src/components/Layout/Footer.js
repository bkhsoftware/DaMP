// src/components/Footer.js
import React from 'react';
import { Box, Typography, Container, Link, Grid } from '@mui/material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: 'auto',
        backgroundColor: (theme) =>
          theme.palette.mode === 'light'
            ? theme.palette.grey[50]
            : theme.palette.grey[800],
        borderTop: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={3} justifyContent="space-between">
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              DaMP
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Diet and Meal Planner
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Links
            </Typography>
            <Link href="#" color="text.secondary" display="block">About</Link>
            <Link href="#" color="text.secondary" display="block">Privacy Policy</Link>
            <Link href="#" color="text.secondary" display="block">Terms of Service</Link>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Connect
            </Typography>
            <Link href="#" color="text.secondary" display="block">Help Center</Link>
            <Link href="#" color="text.secondary" display="block">Contact Support</Link>
            <Link href="#" color="text.secondary" display="block">Feedback</Link>
          </Grid>
        </Grid>
        <Box sx={{ mt: 3 }}>
          <Typography variant="body2" color="text.secondary" align="center">
            © {new Date().getFullYear()} Diet and Meal Planner (DaMP). All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
