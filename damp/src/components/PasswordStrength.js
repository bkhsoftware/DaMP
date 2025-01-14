// src/components/PasswordStrength.js
import React, { useMemo } from 'react';
import { 
  Box, 
  Typography, 
  LinearProgress, 
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useTheme 
} from '@mui/material';
import {
  Check as CheckIcon,
  Close as CloseIcon
} from '@mui/icons-material';

const PasswordStrength = ({ 
  password,
  id, // For aria-describedby
  hideRequirements = false // Option to hide visual requirements but keep them for screen readers
}) => {
  const theme = useTheme();

  // Calculate requirements status
  const requirements = useMemo(() => [
    {
      id: 'length',
      label: 'At least 8 characters long',
      met: password.length >= 8,
      current: password.length,
      total: 8
    },
    {
      id: 'lowercase',
      label: 'Contains lowercase letter',
      met: /[a-z]/.test(password),
      current: (password.match(/[a-z]/g) || []).length,
      total: 1
    },
    {
      id: 'uppercase',
      label: 'Contains uppercase letter',
      met: /[A-Z]/.test(password),
      current: (password.match(/[A-Z]/g) || []).length,
      total: 1
    },
    {
      id: 'number',
      label: 'Contains number',
      met: /\d/.test(password),
      current: (password.match(/\d/g) || []).length,
      total: 1
    },
    {
      id: 'special',
      label: 'Contains special character',
      met: /[!@#$%^&*(),.?":{}|<>]/.test(password),
      current: (password.match(/[!@#$%^&*(),.?":{}|<>]/g) || []).length,
      total: 1
    }
  ], [password]);

  // Calculate overall strength
  const strengthScore = useMemo(() => {
    const metRequirements = requirements.filter(req => req.met).length;
    return (metRequirements / requirements.length) * 100;
  }, [requirements]);

  // Get strength label and color
  const getStrengthInfo = (score) => {
    if (score < 40) return { label: 'Weak', color: theme.palette.error.main };
    if (score < 70) return { label: 'Moderate', color: theme.palette.warning.main };
    return { label: 'Strong', color: theme.palette.success.main };
  };

  const strengthInfo = getStrengthInfo(strengthScore);

  // Construct live region text for screen readers
  const getLiveText = () => {
    const metReqs = requirements.filter(req => req.met);
    const unmetReqs = requirements.filter(req => !req.met);
    
    return `Password strength: ${strengthInfo.label}. ` +
           `${metReqs.length} of ${requirements.length} requirements met. ` +
           (unmetReqs.length > 0 
             ? `Still needed: ${unmetReqs.map(req => req.label).join(', ')}.`
             : 'All requirements met!');
  };

  return (
    <Box 
      sx={{ mt: 1 }} 
      id={id}
      role="group"
      aria-label="Password strength requirements"
    >
      {/* Strength indicator */}
      <Box sx={{ mb: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Typography variant="caption" color="text.secondary">
            Password Strength
          </Typography>
          <Typography 
            variant="caption" 
            sx={{ color: strengthInfo.color }}
            aria-live="polite"
          >
            {strengthInfo.label}
          </Typography>
        </Box>
        
        <LinearProgress 
          variant="determinate" 
          value={strengthScore} 
          sx={{
            height: 8,
            borderRadius: 4,
            backgroundColor: theme.palette.grey[200],
            '& .MuiLinearProgress-bar': {
              backgroundColor: strengthInfo.color,
              transition: 'transform 0.3s ease'
            }
          }}
          aria-label="Password strength indicator"
          aria-valuenow={strengthScore}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuetext={`${strengthInfo.label} - ${Math.round(strengthScore)}%`}
        />

        {/* Live region for dynamic updates */}
        <Typography
          aria-live="polite"
          aria-atomic="true"
          sx={{ position: 'absolute', left: '-9999px' }}
        >
          {getLiveText()}
        </Typography>
      </Box>

      {/* Requirements list */}
      {!hideRequirements && (
        <List 
          dense 
          disablePadding 
          aria-label="Password requirements checklist"
        >
          {requirements.map((requirement) => (
            <ListItem
              key={requirement.id}
              dense
              disableGutters
              sx={{ py: 0.5 }}
            >
              <ListItemIcon sx={{ minWidth: 36 }}>
                {requirement.met ? (
                  <CheckIcon 
                    fontSize="small" 
                    sx={{ color: theme.palette.success.main }}
                    aria-hidden="true"
                  />
                ) : (
                  <CloseIcon 
                    fontSize="small" 
                    sx={{ color: theme.palette.text.disabled }}
                    aria-hidden="true"
                  />
                )}
              </ListItemIcon>
              <ListItemText
                primary={
                  <Typography 
                    variant="caption"
                    color={requirement.met ? 'text.primary' : 'text.secondary'}
                    sx={{ 
                      display: 'flex',
                      alignItems: 'center'
                    }}
                  >
                    {requirement.label}
                    {requirement.current > 0 && (
                      <Typography
                        component="span"
                        variant="caption"
                        color="text.disabled"
                        sx={{ ml: 1 }}
                      >
                        ({requirement.current}/{requirement.total})
                      </Typography>
                    )}
                  </Typography>
                }
              />
            </ListItem>
          ))}
        </List>
      )}
    </Box>
  );
};

export default PasswordStrength;
