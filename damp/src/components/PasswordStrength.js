// src/components/PasswordStrength.js
import React from 'react';
import { Box, Typography, LinearProgress } from '@mui/material';

const calculatePasswordStrength = (password) => {
  let strength = 0;
  const checks = {
    length: password.length >= 8,
    hasUpperCase: /[A-Z]/.test(password),
    hasLowerCase: /[a-z]/.test(password),
    hasNumber: /\d/.test(password),
    hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  };

  // Calculate strength percentage
  strength += checks.length ? 20 : 0;
  strength += checks.hasUpperCase ? 20 : 0;
  strength += checks.hasLowerCase ? 20 : 0;
  strength += checks.hasNumber ? 20 : 0;
  strength += checks.hasSpecialChar ? 20 : 0;

  return {
    score: strength,
    checks,
  };
};

const getStrengthColor = (score) => {
  if (score < 40) return 'error';
  if (score < 70) return 'warning';
  return 'success';
};

const getStrengthLabel = (score) => {
  if (score < 40) return 'Weak';
  if (score < 70) return 'Moderate';
  return 'Strong';
};

const PasswordStrength = ({ password }) => {
  const { score, checks } = calculatePasswordStrength(password);
  const color = getStrengthColor(score);
  const label = getStrengthLabel(score);

  return (
    <Box sx={{ mt: 1 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
        <Typography variant="caption" color="text.secondary">
          Password Strength
        </Typography>
        <Typography variant="caption" color={`${color}.main`}>
          {label}
        </Typography>
      </Box>
      
      <LinearProgress 
        variant="determinate" 
        value={score} 
        color={color}
        sx={{ height: 8, borderRadius: 4 }}
      />

      <Box sx={{ mt: 1 }}>
        {Object.entries(checks).map(([check, passed]) => (
          <Typography
            key={check}
            variant="caption"
            display="block"
            color={passed ? 'success.main' : 'text.secondary'}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
            }}
          >
            {passed ? '✓' : '○'}{' '}
            {check === 'length' && 'At least 8 characters'}
            {check === 'hasUpperCase' && 'Contains uppercase letter'}
            {check === 'hasLowerCase' && 'Contains lowercase letter'}
            {check === 'hasNumber' && 'Contains number'}
            {check === 'hasSpecialChar' && 'Contains special character'}
          </Typography>
        ))}
      </Box>
    </Box>
  );
};

export default PasswordStrength;
