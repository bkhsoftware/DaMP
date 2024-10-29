// src/pages/TermsOfService.js
import React from 'react';
import { Container, Typography, Paper, Box, Divider, useTheme, Stack, Link } from '@mui/material';

const TermsOfService = () => {
  const theme = useTheme();

  return (
    <Container maxWidth="md">
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          Terms of Service
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" paragraph>
          Last updated: {new Date().toLocaleDateString()}
        </Typography>

        <Stack spacing={4}>
          <Box>
            <Typography variant="h5" gutterBottom>
              1. Agreement to Terms
            </Typography>
            <Typography paragraph>
              By accessing or using DaMP (Diet and Meal Planner), you agree to be bound by these Terms of Service and all applicable laws and regulations.
            </Typography>
          </Box>

          <Box>
            <Typography variant="h5" gutterBottom>
              2. Description of Service
            </Typography>
            <Typography paragraph>
              DaMP is a Progressive Web Application that provides meal planning, recipe management, and nutrition tracking functionality. The application operates primarily as a local-first, peer-to-peer service with optional cloud synchronization.
            </Typography>
          </Box>

          <Box>
            <Typography variant="h5" gutterBottom>
              3. User Responsibilities
            </Typography>
            <Typography paragraph>
              As a user of DaMP, you agree to:
            </Typography>
            <ul>
              <li>
                <Typography paragraph>
                  Provide accurate information when creating an account
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  Maintain the security of your account credentials
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  Use the service responsibly and in accordance with these terms
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  Not misuse the P2P networking features or attempt to compromise other users' data
                </Typography>
              </li>
            </ul>
          </Box>

          <Box>
            <Typography variant="h5" gutterBottom>
              4. Intellectual Property
            </Typography>
            <Typography paragraph>
              The application code is available on GitHub under the MIT license. Content you create (such as recipes and meal plans) remains your property. You grant DaMP a license to store and process this content as necessary to provide the service.
            </Typography>
          </Box>

          <Box>
            <Typography variant="h5" gutterBottom>
              5. Privacy and Data
            </Typography>
            <Typography paragraph>
              Your privacy and data security are important to us. Please review our{' '}
              <Link href="/privacy-policy">Privacy Policy</Link> to understand how we handle your data.
            </Typography>
          </Box>

          <Box>
            <Typography variant="h5" gutterBottom>
              6. Disclaimer of Warranties
            </Typography>
            <Typography paragraph>
              DaMP is provided "as is" without any warranties. While we strive to maintain high quality and reliability, we cannot guarantee the service will always be available or error-free.
            </Typography>
          </Box>

          <Box>
            <Typography variant="h5" gutterBottom>
              7. Limitation of Liability
            </Typography>
            <Typography paragraph>
              DaMP and its developers shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the service.
            </Typography>
          </Box>

          <Box>
            <Typography variant="h5" gutterBottom>
              8. Changes to Terms
            </Typography>
            <Typography paragraph>
              We reserve the right to modify these terms at any time. We will notify users of any significant changes through the application or via email.
            </Typography>
          </Box>

          <Box>
            <Typography variant="h5" gutterBottom>
              9. Contact Information
            </Typography>
            <Typography paragraph>
              For questions about these terms, please contact:
            </Typography>
            <Typography paragraph>
              Björn Kenneth Holmström
              <br />
              Email: bjorn.kenneth.holmstrom@gmail.com
              <br />
              Website: https://bjornkennethholmstrom.wordpress.com/contact/
            </Typography>
          </Box>
        </Stack>
      </Paper>
    </Container>
  );
};

export default TermsOfService;
