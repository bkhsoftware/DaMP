// src/pages/Nutrition.js
import React, { useState } from 'react';
import { 
  Container, 
  Typography, 
  Paper, 
  Box,
  Grid,
  Button,
  Tabs,
  Tab,
} from '@mui/material';
import { 
  CalendarToday,
  TrendingUp,
  RestaurantMenu,
} from '@mui/icons-material';
import NutritionDisplay from '../components/NutritionDisplay';
import NutritionTrends from '../components/NutritionTrends';
import NutritionCalendar from '../components/NutritionCalendar';
import { todaysSummary, monthlyData, sampleNutritionGoals } from '../data/sampleNutritionData';
import { useTheme } from '@mui/material/styles';

export default function Nutrition() {
  const theme = useTheme();
  const sectionColors = theme.palette.sections.nutrition;
  const [currentView, setCurrentView] = useState('today');
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setCalendarOpen(false);
    setCurrentView('today');
  };

return (
    <Container maxWidth="lg">
      <Paper sx={{ p: 3, mb: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Box>
            <Typography variant="h4" gutterBottom>
              Nutrition Tracker
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {selectedDate.toLocaleDateString('default', { 
                weekday: 'long',
                year: 'numeric', 
                month: 'long', 
                day: 'numeric'
              })}
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<CalendarToday />}
            onClick={() => setCalendarOpen(true)}
            sx={{
              bgcolor: sectionColors.primary,
              '&:hover': {
                bgcolor: sectionColors.secondary,
              }
            }}
          >
            View Calendar
          </Button>
        </Box>

        <Tabs
          value={currentView}
          onChange={(e, newValue) => setCurrentView(newValue)}
          sx={{
            '& .MuiTab-root': {
              color: theme.palette.text.secondary,
              '&.Mui-selected': {
                color: sectionColors.primary,
              }
            },
            '& .MuiTabs-indicator': {
              backgroundColor: sectionColors.primary,
            }
          }}
          centered
        >
          <Tab 
            icon={<RestaurantMenu />} 
            label="Today" 
            value="today"
          />
          <Tab 
            icon={<TrendingUp />} 
            label="Trends" 
            value="trends"
          />
        </Tabs>
      </Paper>

      {currentView === 'today' && (
        <NutritionDisplay 
          mealPlan={todaysSummary} 
          goals={sampleNutritionGoals} 
        />
      )}

      {currentView === 'trends' && (
        <NutritionTrends 
          data={monthlyData}
        />
      )}

      <NutritionCalendar
        open={calendarOpen}
        onClose={() => setCalendarOpen(false)}
        data={monthlyData}
        onSelectDate={handleDateSelect}
      />
    </Container>
  );
};

