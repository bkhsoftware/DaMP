import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  Box,
  Typography,
  Grid,
  Paper,
  useTheme,
  alpha
} from '@mui/material';
import {
  Close,
  NavigateBefore,
  NavigateNext,
  Circle as DotIcon
} from '@mui/icons-material';

const NutritionCalendar = ({ open, onClose, data, onSelectDate }) => {
  const theme = useTheme();
  const sectionColors = theme.palette.sections.nutrition;
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate();

  const firstDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  ).getDay();

  const getScoreColor = (score) => {
    if (score >= 90) return theme.palette.success.main;
    if (score >= 70) return theme.palette.warning.main;
    return theme.palette.error.main;
  };

  const renderDays = () => {
    const days = [];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    // Render day names
    dayNames.forEach((day) => {
      days.push(
        <Grid item xs={1.7} key={`header-${day}`}>
          <Typography 
            variant="caption" 
            align="center" 
            sx={{ 
              display: 'block',
              color: 'text.secondary',
              fontWeight: 500
            }}
          >
            {day}
          </Typography>
        </Grid>
      );
    });

    // Add empty cells for days before the first of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<Grid item xs={1.7} key={`empty-${i}`} />);
    }

    // Render calendar days
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
      const dayData = data.find(d => new Date(d.date).toDateString() === date.toDateString());
      const isToday = date.toDateString() === new Date().toDateString();

      days.push(
        <Grid item xs={1.7} key={day}>
          <Paper
            elevation={isToday ? 3 : 1}
            sx={{
              p: 1,
              textAlign: 'center',
              cursor: 'pointer',
              border: isToday ? `2px solid ${sectionColors.primary}` : 'none',
              '&:hover': {
                bgcolor: alpha(sectionColors.primary, 0.1),
              }
            }}
            onClick={() => dayData && onSelectDate(date)}
          >
            <Typography variant="body2">{day}</Typography>
            {dayData && (
              <Box 
                display="flex" 
                justifyContent="center" 
                gap={0.5}
                mt={0.5}
              >
                <DotIcon 
                  sx={{ 
                    fontSize: 8,
                    color: getScoreColor(dayData.overallScore)
                  }} 
                />
              </Box>
            )}
          </Paper>
        </Grid>
      );
    }

    return days;
  };

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Box display="flex" alignItems="center" gap={1}>
            <IconButton onClick={prevMonth}>
              <NavigateBefore />
            </IconButton>
            <Typography variant="h6">
              {currentDate.toLocaleString('default', { 
                month: 'long', 
                year: 'numeric' 
              })}
            </Typography>
            <IconButton onClick={nextMonth}>
              <NavigateNext />
            </IconButton>
          </Box>
          <IconButton onClick={onClose}>
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Grid 
          container 
          spacing={1} 
          justifyContent="center"
          sx={{ pt: 2 }}
        >
          {renderDays()}
        </Grid>

        <Box sx={{ mt: 3 }}>
          <Typography variant="subtitle2" gutterBottom>
            Legend:
          </Typography>
          <Box display="flex" gap={3}>
            <Box display="flex" alignItems="center" gap={1}>
              <DotIcon sx={{ color: theme.palette.success.main, fontSize: 8 }} />
              <Typography variant="caption">Excellent (90+)</Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={1}>
              <DotIcon sx={{ color: theme.palette.warning.main, fontSize: 8 }} />
              <Typography variant="caption">Good (70-89)</Typography>
            </Box>
            <Box display="flex" alignItems="center" gap={1}>
              <DotIcon sx={{ color: theme.palette.error.main, fontSize: 8 }} />
              <Typography variant="caption">Needs Improvement (&lt;70)</Typography>
            </Box>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default NutritionCalendar;
