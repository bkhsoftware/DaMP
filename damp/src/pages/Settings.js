// src/pages/Settings.js
import React, { useState } from 'react';
import { Container, Typography, Paper, Box, List, ListItem, ListItemText, ListItemIcon, ListItemSecondaryAction, Switch, Divider, Button, Select, MenuItem, FormControl, InputLabel, Grid, Link, Dialog, DialogTitle, DialogContent, DialogActions, TextField, useTheme } from '@mui/material';
import { Notifications, Language, Security, Email, Help, Feedback, ChevronRight } from '@mui/icons-material';

const Settings = () => {
  const theme = useTheme();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [language, setLanguage] = useState('en');
  const [emailPreferences, setEmailPreferences] = useState({
    weekly: true,
    promotions: false,
    updates: true
  });
  const [dialogOpen, setDialogOpen] = useState('');

  const handleOpenDialog = (type) => {
    setDialogOpen(type);
  };

  const handleCloseDialog = () => {
    setDialogOpen('');
  };

  return (
    <Container maxWidth="md">
      <Typography variant="h4" gutterBottom>Settings</Typography>

      {/* Notifications */}
      <Paper sx={{ mb: 3 }}>
        <List>
          <ListItem>
            <ListItemIcon>
              <Notifications />
            </ListItemIcon>
            <ListItemText 
              primary="Notifications" 
              secondary="Manage push notifications and alerts"
            />
            <ListItemSecondaryAction>
              <Button onClick={() => handleOpenDialog('notifications')}>
                Manage Settings
              </Button>
            </ListItemSecondaryAction>
          </ListItem>
        </List>
      </Paper>

      {/* Language and Region */}
      <Paper sx={{ mb: 3 }}>
        <List>
          <ListItem>
            <ListItemIcon>
              <Language />
            </ListItemIcon>
            <ListItemText 
              primary="Language Preferences" 
              secondary="Choose your preferred language"
            />
            <ListItemSecondaryAction>
              <FormControl sx={{ minWidth: 120 }}>
                <Select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  size="small"
                >
                  <MenuItem value="en">English</MenuItem>
                  <MenuItem value="es">Español</MenuItem>
                  <MenuItem value="fr">Français</MenuItem>
                  <MenuItem value="de">Deutsch</MenuItem>
                </Select>
              </FormControl>
            </ListItemSecondaryAction>
          </ListItem>
        </List>
      </Paper>

      {/* Email Preferences */}
      <Paper sx={{ mb: 3 }}>
        <List>
          <ListItem>
            <ListItemIcon>
              <Email />
            </ListItemIcon>
            <ListItemText 
              primary="Email Preferences" 
              secondary="Manage email notifications and updates"
            />
            <ListItemSecondaryAction>
              <Button onClick={() => handleOpenDialog('email')}>
                Manage Settings
              </Button>
            </ListItemSecondaryAction>
          </ListItem>
        </List>
      </Paper>

      {/* Privacy & Security */}
      <Paper sx={{ mb: 3 }}>
        <List>
          <ListItem>
            <ListItemIcon>
              <Security />
            </ListItemIcon>
            <ListItemText 
              primary="Privacy Settings" 
              secondary="Manage your privacy and security preferences"
            />
            <ListItemSecondaryAction>
              <Button onClick={() => handleOpenDialog('privacy')}>
                Manage Settings
              </Button>
            </ListItemSecondaryAction>
          </ListItem>
        </List>
      </Paper>

      {/* Help & Support */}
      <Paper sx={{ mb: 3 }}>
        <List>
          <ListItem button component={Link} href="/help">
            <ListItemIcon>
              <Help />
            </ListItemIcon>
            <ListItemText 
              primary="Help Center" 
              secondary="Get help and find answers to your questions"
            />
            <ChevronRight />
          </ListItem>
          <Divider />
          <ListItem button component={Link} href="/contact">
            <ListItemIcon>
              <Feedback />
            </ListItemIcon>
            <ListItemText 
              primary="Contact Support" 
              secondary="Get in touch with our support team"
            />
            <ChevronRight />
          </ListItem>
        </List>
      </Paper>

      {/* Settings Dialogs */}
      <Dialog open={Boolean(dialogOpen)} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {dialogOpen === 'notifications' && 'Notification Settings'}
          {dialogOpen === 'email' && 'Email Preferences'}
          {dialogOpen === 'privacy' && 'Privacy Settings'}
        </DialogTitle>
        <DialogContent>
          {/* Add appropriate content for each dialog type */}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button variant="contained" onClick={handleCloseDialog}>Save</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Settings;
