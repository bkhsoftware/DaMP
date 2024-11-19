// src/pages/UserProfile.js
import React, { useEffect, useState, useRef } from 'react';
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
  Box,
  Chip,
  IconButton,
  Divider,
  MenuItem,
  Alert,
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import { 
  Edit as EditIcon,
  PhotoCamera,
  Save as SaveIcon,
  Add as AddIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material';
import { fetchUserProfileAsync, updateUserProfileAsync } from '../store/slices/userProfileSlice';
import { useTheme } from '@mui/material/styles';

const DIET_TYPES = [
  'Balanced',
  'High-protein',
  'Low-carb',
  'Vegetarian',
  'Vegan',
  'Pescatarian',
  'Mediterranean',
  'Keto',
  'Other'
];

const HEALTH_GOALS = {
  'Weight Management': [
    'Lose weight',
    'Gain weight',
    'Maintain current weight'
  ],
  'Nutrition': [
    'Eat more protein',
    'Reduce sugar intake',
    'Increase fiber intake',
    'Eat more vegetables',
    'Control portion sizes'
  ],
  'Dietary Preferences': [
    'Follow vegetarian diet',
    'Follow vegan diet',
    'Follow Mediterranean diet',
    'Follow keto diet'
  ],
  'Health Conditions': [
    'Manage diabetes',
    'Lower cholesterol',
    'Control blood pressure',
    'Manage food allergies'
  ],
  'Lifestyle': [
    'Cook more meals at home',
    'Meal prep weekly',
    'Stay hydrated',
    'Reduce processed foods'
  ]
};

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB

const UserProfile = () => {
  const theme = useTheme();
  const sectionColors = theme.palette.sections.profile;
  const dispatch = useDispatch();
  const { profile, status, error } = useSelector((state) => state.userProfile);
  const [editMode, setEditMode] = useState(false);
  const [localProfile, setLocalProfile] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [imageError, setImageError] = useState('');
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const fileInputRef = useRef(null);
  const [goalDialogOpen, setGoalDialogOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [customGoal, setCustomGoal] = useState('');
  const [editingGoalIndex, setEditingGoalIndex] = useState(null);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchUserProfileAsync());
    }
  }, [status, dispatch]);

  // Update localProfile when profile data is loaded
  useEffect(() => {
    if (profile && !localProfile) {
      setLocalProfile({
        ...profile,
        healthGoals: profile.healthGoals || [], // Ensure healthGoals exists
        dietType: profile.dietType || 'Balanced', // Set default diet type
        height: profile.height || '',
        weight: profile.weight || '',
        fullName: profile.fullName || '',
        email: profile.email || '',
      });
    }
  }, [profile, localProfile]);

  const handleChange = (e) => {
    setLocalProfile({
      ...localProfile,
      [e.target.name]: e.target.value
    });
  };

  // Handle entering edit mode
  const handleEditMode = () => {
    if (!editMode) {
      // When entering edit mode, ensure we're working with the latest profile data
      setLocalProfile({
        ...profile,
        healthGoals: profile.healthGoals || [],
        dietType: profile.dietType || 'Balanced',
        height: profile.height || '',
        weight: profile.weight || '',
        fullName: profile.fullName || '',
        email: profile.email || '',
      });
    }
    setEditMode(!editMode);
  };

  const handleSave = async () => {
    try {
      await dispatch(updateUserProfileAsync(localProfile)).unwrap();
      setEditMode(false);
      setSnackbar({
        open: true,
        message: 'Profile updated successfully!',
        severity: 'success'
      });
    } catch (err) {
      setSnackbar({
        open: true,
        message: err.message || 'Failed to update profile',
        severity: 'error'
      });
    }
  };

  // Loading state
  if (status === 'loading' && !localProfile) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress sx={{ color: sectionColors.primary }} />
      </Box>
    );
  }

  // Error state
  if (status === 'failed' && error) {
    return (
      <Alert severity="error" sx={{ mt: 2 }}>
        Error: {error}
      </Alert>
    );
  }

  // Don't render until we have profile data
  if (!localProfile) {
    return null;
  }

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_IMAGE_SIZE) {
      setImageError('Image size should be less than 5MB');
      setSnackbar({
        open: true,
        message: 'Image size should be less than 5MB',
        severity: 'error'
      });
      return;
    }

    try {
      const base64 = await convertFileToBase64(file);
      setLocalProfile({
        ...localProfile,
        avatar: base64
      });
      setImageError('');
    } catch (error) {
      setImageError('Failed to process image');
      setSnackbar({
        open: true,
        message: 'Failed to process image',
        severity: 'error'
      });
    }
  };

  const convertFileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleRemoveImage = () => {
    setShowDeleteDialog(true);
  };

  const confirmRemoveImage = () => {
    setLocalProfile({
      ...localProfile,
      avatar: null
    });
    setShowDeleteDialog(false);
  };

  const handleAddGoal = () => {
    setGoalDialogOpen(true);
  };

  const handleGoalSelect = (goal) => {
    if (!localProfile.healthGoals.includes(goal)) {
      setLocalProfile({
        ...localProfile,
        healthGoals: [...localProfile.healthGoals, goal]
      });
    }
    setGoalDialogOpen(false);
    setSelectedCategory('');
  };

  const handleCustomGoalAdd = () => {
    if (customGoal.trim() && !localProfile.healthGoals.includes(customGoal.trim())) {
      setLocalProfile({
        ...localProfile,
        healthGoals: [...localProfile.healthGoals, customGoal.trim()]
      });
      setCustomGoal('');
      setGoalDialogOpen(false);
    }
  };

  const handleGoalDelete = (index) => {
    setLocalProfile({
      ...localProfile,
      healthGoals: localProfile.healthGoals.filter((_, i) => i !== index)
    });
  };

  const renderHealthGoalsSection = () => (
    <Grid item xs={12}>
      <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        Health Goals
        {editMode && (
          <IconButton 
            size="small" 
            onClick={handleAddGoal}
            sx={{ 
              bgcolor: `${sectionColors.primary}20`,
              '&:hover': { bgcolor: `${sectionColors.primary}40` }
            }}
          >
            <AddIcon sx={{ color: sectionColors.primary }} />
          </IconButton>
        )}
      </Typography>
      
      <Box display="flex" flexWrap="wrap" gap={1}>
        {localProfile?.healthGoals.map((goal, index) => (
          <Chip
            key={index}
            label={goal}
            onDelete={editMode ? () => handleGoalDelete(index) : undefined}
            sx={{
              bgcolor: sectionColors.primary,
              color: 'white',
              '& .MuiChip-deleteIcon': {
                color: 'white',
                '&:hover': {
                  color: 'rgba(255, 255, 255, 0.7)',
                }
              }
            }}
          />
        ))}
        {editMode && localProfile?.healthGoals.length === 0 && (
          <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
            No health goals set. Click the + button to add goals.
          </Typography>
        )}
      </Box>

      <Dialog
        open={goalDialogOpen}
        onClose={() => setGoalDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ pb: 1 }}>
          Add Health Goal
        </DialogTitle>
        <DialogContent sx={{ pb: 1 }}>
          {!selectedCategory ? (
            <Grid container spacing={2}>
              {Object.entries(HEALTH_GOALS).map(([category, goals]) => (
                <Grid item xs={12} sm={6} key={category}>
                  <Button
                    variant="outlined"
                    onClick={() => setSelectedCategory(category)}
                    fullWidth
                    sx={{
                      height: '100%',
                      textAlign: 'left',
                      borderColor: sectionColors.primary,
                      color: 'text.primary',
                      '&:hover': {
                        borderColor: sectionColors.secondary,
                        bgcolor: `${sectionColors.primary}10`,
                      }
                    }}
                  >
                    <Box>
                      <Typography variant="subtitle2" color={sectionColors.primary}>
                        {category}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {goals.length} goals available
                      </Typography>
                    </Box>
                  </Button>
                </Grid>
              ))}
              <Grid item xs={12}>
                <Divider sx={{ my: 1 }}>
                  <Typography variant="caption" color="text.secondary">or</Typography>
                </Divider>
                <TextField
                  fullWidth
                  label="Add Custom Goal"
                  value={customGoal}
                  onChange={(e) => setCustomGoal(e.target.value)}
                  variant="outlined"
                  size="small"
                  InputProps={{
                    endAdornment: (
                      <Button
                        onClick={handleCustomGoalAdd}
                        disabled={!customGoal.trim()}
                        sx={{ color: sectionColors.primary }}
                      >
                        Add
                      </Button>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: sectionColors.primary,
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: sectionColors.primary,
                    }
                  }}
                />
              </Grid>
            </Grid>
          ) : (
            <Box>
              <Button
                onClick={() => setSelectedCategory('')}
                sx={{ mb: 2, color: sectionColors.primary }}
              >
                ← Back to Categories
              </Button>
              <Grid container spacing={1}>
                {HEALTH_GOALS[selectedCategory].map((goal) => (
                  <Grid item xs={12} key={goal}>
                    <Button
                      fullWidth
                      variant="outlined"
                      onClick={() => handleGoalSelect(goal)}
                      disabled={localProfile.healthGoals.includes(goal)}
                      sx={{
                        justifyContent: 'flex-start',
                        borderColor: sectionColors.primary,
                        color: localProfile.healthGoals.includes(goal) 
                          ? 'text.disabled' 
                          : 'text.primary',
                        '&:hover': {
                          borderColor: sectionColors.secondary,
                          bgcolor: `${sectionColors.primary}10`,
                        }
                      }}
                    >
                      {goal}
                    </Button>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button 
            onClick={() => {
              setGoalDialogOpen(false);
              setSelectedCategory('');
              setCustomGoal('');
            }}
            sx={{ color: 'text.secondary' }}
          >
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </Grid>
  );

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Box display="flex" justifyContent="space-between" alignItems="flex-start">
              <Typography variant="h4" gutterBottom>
                Profile
              </Typography>
              <Button
                startIcon={editMode ? <SaveIcon /> : <EditIcon />}
                onClick={() => editMode ? handleSave() : setEditMode(true)}
                sx={{
                  bgcolor: editMode ? sectionColors.primary : 'transparent',
                  color: editMode ? 'white' : sectionColors.primary,
                  '&:hover': {
                    bgcolor: editMode ? sectionColors.secondary : `${sectionColors.primary}10`,
                  }
                }}
              >
                {editMode ? 'Save Changes' : 'Edit Profile'}
              </Button>
            </Box>

            <Box display="flex" flexDirection="column" alignItems="center" gap={2} my={4}>
              <Box position="relative">
                <Avatar 
                  alt={localProfile?.username} 
                  src={localProfile?.avatar} 
                  sx={{ 
                    width: 120, 
                    height: 120,
                    border: `4px solid ${sectionColors.primary}`,
                    cursor: editMode ? 'pointer' : 'default',
                  }}
                  onClick={() => editMode && fileInputRef.current?.click()}
                />
                {editMode && (
                  <Box sx={{ position: 'absolute', right: -20, top: 0 }}>
                    <input
                      type="file"
                      ref={fileInputRef}
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={handleImageUpload}
                    />
                    <IconButton 
                      sx={{ 
                        bgcolor: sectionColors.primary,
                        color: 'white',
                        '&:hover': {
                          bgcolor: sectionColors.secondary,
                        }
                      }}
                      size="small"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <PhotoCamera />
                    </IconButton>
                    {localProfile?.avatar && (
                      <IconButton 
                        sx={{ 
                          bgcolor: theme.palette.error.main,
                          color: 'white',
                          mt: 1,
                          '&:hover': {
                            bgcolor: theme.palette.error.dark,
                          }
                        }}
                        size="small"
                        onClick={handleRemoveImage}
                      >
                        <DeleteIcon />
                      </IconButton>
                    )}
                  </Box>
                )}
              </Box>
              {imageError && (
                <Typography color="error" variant="caption">
                  {imageError}
                </Typography>
              )}
              <Typography variant="h5" sx={{ color: sectionColors.primary }}>
                {localProfile?.username}
              </Typography>
            </Box>

            <Divider sx={{ my: 3 }} />

            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Full Name"
                  name="fullName"
                  value={localProfile.fullName}
                  onChange={handleChange}
                  disabled={!editMode}
                  sx={{
                    '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: sectionColors.primary,
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: sectionColors.primary,
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Email"
                  name="email"
                  value={localProfile.email}
                  onChange={handleChange}
                  disabled={!editMode}
                  sx={{
                    '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: sectionColors.primary,
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: sectionColors.primary,
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  select
                  label="Diet Type"
                  name="dietType"
                  value={localProfile.dietType}
                  onChange={handleChange}
                  disabled={!editMode}
                  sx={{
                    '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: sectionColors.primary,
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: sectionColors.primary,
                    }
                  }}
                >
                  {DIET_TYPES.map(type => (
                    <MenuItem key={type} value={type}>{type}</MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Weight (kg)"
                  name="weight"
                  type="number"
                  value={localProfile.weight}
                  onChange={handleChange}
                  disabled={!editMode}
                  sx={{
                    '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: sectionColors.primary,
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: sectionColors.primary,
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Height (cm)"
                  name="height"
                  type="number"
                  value={localProfile.height}
                  onChange={handleChange}
                  disabled={!editMode}
                  sx={{
                    '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: sectionColors.primary,
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: sectionColors.primary,
                    }
                  }}
                />
              </Grid>

              {renderHealthGoalsSection()}
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert 
          onClose={() => setSnackbar({ ...snackbar, open: false })} 
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>

      <Dialog
        open={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
      >
        <DialogTitle>Remove Profile Picture?</DialogTitle>
        <DialogContent>
          Are you sure you want to remove your profile picture?
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowDeleteDialog(false)}>Cancel</Button>
          <Button 
            onClick={confirmRemoveImage} 
            color="error"
            variant="contained"
          >
            Remove
          </Button>
        </DialogActions>
      </Dialog>
    </Grid>
  );
};

export default UserProfile;
