// src/pages/AboutFeedback.js
import React from 'react';
import { Container, Typography, Paper, Box, Grid, Button, Card, CardContent, Link, Divider, useTheme, Stack } from '@mui/material';
import { Email, Language, GitHub, LinkedIn, Update, BugReport, LiveHelp, Policy, Description } from '@mui/icons-material';
import VersionHistory from '../components/VersionHistory';

const AboutFeedback = () => {
  const theme = useTheme();
  const version = '1.0.0'; // You can manage this with your build process

  return (
    <Container maxWidth="md">
      <Stack spacing={3}>
        {/* About Section */}
        <Paper sx={{ p: 4 }}>
          <Typography variant="h4" gutterBottom>
            About DaMP
          </Typography>
          
          <Typography variant="body1" paragraph>
            DaMP (Diet and Meal Planner) is a Progressive Web Application designed to help users plan meals, 
            track nutrition, and manage their diet effectively. Built with a focus on privacy and offline-first 
            functionality, DaMP aims to make healthy eating more accessible and manageable for everyone.
          </Typography>

          {/* Developer Info */}
          <Box sx={{ my: 3 }}>
            <Typography variant="h6" gutterBottom>
              Developer
            </Typography>
            <Typography variant="body1" paragraph>
              DaMP is currently developed and maintained by Björn Kenneth Holmström, a software developer 
              passionate about creating useful tools that make a difference in people's lives.
            </Typography>
          </Box>

          {/* License Info */}
          <Box sx={{ my: 3 }}>
            <Typography variant="h6" gutterBottom>
              License
            </Typography>
            <Typography variant="body1" paragraph>
              DaMP is licensed under the MIT License, which means:
            </Typography>
            <ul>
              <li>
                <Typography paragraph>
                  You can freely use, modify, and distribute the software
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  You must include the original copyright notice and license
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  The software comes with no warranties
                </Typography>
              </li>
            </ul>
            <Typography variant="body1" paragraph>
              DaMP uses CosmicSyncCore for P2P functionality, which is licensed separately under its own terms.
              For more information, visit the{' '}
              <Link
                href="https://github.com/bkhsoftware/DaMP"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub repository
              </Link>.
            </Typography>
          </Box>

          {/* Version Info */}
          <Box sx={{ my: 3 }}>
            <Typography variant="h6" gutterBottom>
              Version Information
            </Typography>
            <VersionHistory />
          </Box>
        </Paper>

        <Grid item xs={12} sm={6}>
          <Card variant="outlined">
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Open Source
              </Typography>
              <Stack spacing={2}>
                <Box display="flex" alignItems="center" gap={1}>
                  <GitHub />
                  <Link 
                    href="https://github.com/bkhsoftware/DaMP"
                    target="_blank"
                    rel="noopener noreferrer"
                    underline="hover"
                  >
                    Project Repository (bkhsoftware)
                  </Link>
                </Box>
                <Box display="flex" alignItems="center" gap={1}>
                  <GitHub />
                  <Link 
                    href="https://github.com/BjornKennethHolmstrom"
                    target="_blank"
                    rel="noopener noreferrer"
                    underline="hover"
                  >
                    Developer Profile
                  </Link>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Contact & Feedback Section */}
        <Paper sx={{ p: 4 }}>
          <Typography variant="h4" gutterBottom>
            Contact & Feedback
          </Typography>
          
          <Grid container spacing={3}>
            {/* Email Contact */}
            <Grid item xs={12} md={6}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Direct Contact
                  </Typography>
                  <Box display="flex" alignItems="center" gap={1} mb={2}>
                    <Email color="primary" />
                    <Link 
                      href="mailto:bjorn.kenneth.holmstrom@gmail.com"
                      underline="hover"
                    >
                      bjorn.kenneth.holmstrom@gmail.com
                    </Link>
                  </Box>
                  <Button 
                    variant="contained" 
                    startIcon={<Email />}
                    href="mailto:bjorn.kenneth.holmstrom@gmail.com"
                    fullWidth
                  >
                    Send Email
                  </Button>
                </CardContent>
              </Card>
            </Grid>

            {/* Website Contact */}
            <Grid item xs={12} md={6}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Website Contact Form
                  </Typography>
                  <Box display="flex" alignItems="center" gap={1} mb={2}>
                    <Language color="primary" />
                    <Link 
                      href="https://bjornkennethholmstrom.wordpress.com/contact/"
                      target="_blank"
                      rel="noopener noreferrer"
                      underline="hover"
                    >
                      Contact Form
                    </Link>
                  </Box>
                  <Button 
                    variant="contained" 
                    startIcon={<Language />}
                    href="https://bjornkennethholmstrom.wordpress.com/contact/"
                    target="_blank"
                    rel="noopener noreferrer"
                    fullWidth
                  >
                    Visit Contact Page
                  </Button>
                </CardContent>
              </Card>
            </Grid>

            {/* Bug Reports */}
            <Grid item xs={12} md={6}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Report an Issue
                  </Typography>
                  <Typography variant="body2" paragraph>
                    Found a bug or have a technical issue? Please let me know with as much detail as possible.
                  </Typography>
                  <Button 
                    variant="outlined" 
                    startIcon={<BugReport />}
                    href="mailto:bjorn.kenneth.holmstrom@gmail.com?subject=DaMP Bug Report"
                    fullWidth
                  >
                    Report Bug
                  </Button>
                </CardContent>
              </Card>
            </Grid>

            {/* Feature Requests */}
            <Grid item xs={12} md={6}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Feature Requests
                  </Typography>
                  <Typography variant="body2" paragraph>
                    Have an idea for improving DaMP? I'd love to hear your suggestions!
                  </Typography>
                  <Button 
                    variant="outlined" 
                    startIcon={<LiveHelp />}
                    href="mailto:bjorn.kenneth.holmstrom@gmail.com?subject=DaMP Feature Request"
                    fullWidth
                  >
                    Suggest Feature
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Paper>

        {/* Legal Section */}
        <Paper sx={{ p: 4 }}>
          <Typography variant="h5" gutterBottom>
            Legal Information
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Button
                startIcon={<Policy />}
                fullWidth
                variant="text"
                component={Link}
                href="/privacy-policy"
              >
                Privacy Policy
              </Button>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Button
                startIcon={<Description />}
                fullWidth
                variant="text"
                component={Link}
                href="/terms-of-service"
              >
                Terms of Service
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </Stack>
    </Container>
  );
};

export default AboutFeedback;
