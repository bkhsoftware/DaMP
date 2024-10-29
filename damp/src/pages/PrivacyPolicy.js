// src/pages/PrivacyPolicy.js
import React from 'react';
import { Container, Typography, Paper, Box, Divider, useTheme, Stack } from '@mui/material';

const PrivacyPolicy = () => {
  const theme = useTheme();

  return (
    <Container maxWidth="md">
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          Privacy Policy
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" paragraph>
          Last updated: {new Date().toLocaleDateString()}
        </Typography>

        <Stack spacing={4}>
          <Box>
            <Typography variant="h5" gutterBottom>
              Introduction
            </Typography>
            <Typography paragraph>
              DaMP (Diet and Meal Planner) is committed to protecting your privacy. This Privacy Policy explains how your personal information is collected, used, and protected in our local-first, peer-to-peer (P2P) application.
            </Typography>
          </Box>

          <Box>
            <Typography variant="h5" gutterBottom>
              Data Collection and Storage
            </Typography>
            <Typography paragraph>
              DaMP operates primarily as a local-first application, meaning:
            </Typography>
            <ul>
              <li>
                <Typography paragraph>
                  Your data is primarily stored locally on your device
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  Optional peer-to-peer synchronization is available but requires explicit consent
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  Minimal data is stored on our central servers, limited to basic account information required for authentication
                </Typography>
              </li>
            </ul>
          </Box>

          <Box>
            <Typography variant="h5" gutterBottom>
              Information We Collect
            </Typography>
            <Typography paragraph>
              The following information may be collected and stored:
            </Typography>
            <ul>
              <li>
                <Typography paragraph>
                  Account information (email address for authentication)
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  User preferences and settings
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  Meal plans, recipes, and shopping lists (stored locally on your device)
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  Anonymous usage statistics (if you opt-in)
                </Typography>
              </li>
            </ul>
          </Box>

          <Box>
            <Typography variant="h5" gutterBottom>
              P2P Data Sharing
            </Typography>
            <Typography paragraph>
              When you enable P2P synchronization:
            </Typography>
            <ul>
              <li>
                <Typography paragraph>
                  Data is encrypted end-to-end before being shared with peers
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  You maintain control over what data is shared
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  You can revoke sharing permissions at any time
                </Typography>
              </li>
            </ul>
          </Box>

          <Box>
            <Typography variant="h5" gutterBottom>
              Data Security
            </Typography>
            <Typography paragraph>
              We implement several measures to protect your data:
            </Typography>
            <ul>
              <li>
                <Typography paragraph>
                  Local encryption of sensitive data
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  End-to-end encryption for P2P data transfers
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  Secure protocols for all communications with our servers
                </Typography>
              </li>
            </ul>
          </Box>

          <Box>
            <Typography variant="h5" gutterBottom>
              Your Rights
            </Typography>
            <Typography paragraph>
              You have the right to:
            </Typography>
            <ul>
              <li>
                <Typography paragraph>
                  Access your personal data
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  Correct inaccurate data
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  Delete your data
                </Typography>
              </li>
              <li>
                <Typography paragraph>
                  Export your data in a portable format
                </Typography>
              </li>
            </ul>
          </Box>

          <Box>
            <Typography variant="h5" gutterBottom>
              Contact Information
            </Typography>
            <Typography paragraph>
              For any privacy-related questions or concerns, please contact:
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

export default PrivacyPolicy;
