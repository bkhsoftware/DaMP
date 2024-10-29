// src/pages/UserProfile.js
import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  TextField, 
  Button, 
  Grid, 
  Avatar, 
  Typography, 
  CircularProgress,
  Card,
  CardContent,
  Box
} from '@mui/material';
import { fetchUserProfileAsync, updateUserProfileAsync } from '../store/slices/userProfileSlice';
import { useTheme } from '@mui/material/styles';

const UserProfile = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { profile, status, error } = useSelector((state) => state.userProfile);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchUserProfileAsync());
    }
  }, [status, dispatch]);

  const handleChange = (e) => {
    dispatch(updateUserProfileAsync({ ...profile, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateUserProfileAsync(profile));
  };

  if (status === 'loading') {
    return <CircularProgress />;
  }

  if (status === 'failed') {
    return <Typography color="error">Error: {error}</Typography>;
  }

  if (!profile) {
    return null;
  }

  return (
    <Card>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
                <Avatar 
                  alt={profile.username} 
                  src="/path/to/avatar" 
                  sx={{ 
                    width: 100, 
                    height: 100,
                    border: `3px solid ${theme.palette.sections.profile.primary}`
                  }} 
                />
                <Typography variant="h5" color="primary">
                  {profile.username}
                </Typography>
              </Box>
            </Grid>
            
            {/* Profile fields */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Full Name"
                name="fullName"
                value={profile.fullName}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                value={profile.email}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Diet Type"
                name="dietType"
                value={profile.dietType}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Weight (kg)"
                name="weight"
                type="number"
                value={profile.weight}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Height (cm)"
                name="height"
                type="number"
                value={profile.height}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12}>
              <Button 
                type="submit" 
                variant="contained" 
                sx={{ 
                  bgcolor: theme.palette.sections.profile.primary,
                  '&:hover': { bgcolor: theme.palette.sections.profile.secondary }
                }}
                fullWidth
              >
                Update Profile
              </Button>
            </Grid>
          </Grid>
        </form>
      </CardContent>
    </Card>
  );
};

export default UserProfile;
