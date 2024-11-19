import React, { useState } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Grid,
  ToggleButtonGroup,
  ToggleButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  useTheme
} from '@mui/material';
import { NUTRIENT_GROUPS } from '../constants/nutrition';

const NutritionTrends = ({ data, timeRange = '7d' }) => {
  const theme = useTheme();
  const sectionColors = theme.palette.sections.nutrition;
  const [selectedGroup, setSelectedGroup] = useState('macros');
  const [selectedTimeRange, setSelectedTimeRange] = useState(timeRange);

  // Style objects
  const styles = {
    toggleButton: {
      '&.Mui-selected': {
        backgroundColor: `${sectionColors.primary} !important`,
        color: '#fff',
      },
      '&.Mui-selected:hover': {
        backgroundColor: `${sectionColors.secondary} !important`,
        color: '#fff',
      },
    },
    select: {
      '& .MuiOutlinedInput-root': {
        '&.Mui-focused fieldset': {
          borderColor: sectionColors.primary,
        },
      },
      '& .MuiInputLabel-root.Mui-focused': {
        color: sectionColors.primary,
      },
    },
  };

  // Sample data structure (replace with real data)
  const trendData = [
    {
      date: '2024-03-01',
      calories: 2100,
      protein: 120,
      carbs: 240,
      fat: 70,
      fiber: 25,
      mealScore: 85,
    },
    // ... more data points
  ];

  const timeRangeOptions = [
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
    { value: '1y', label: 'Last Year' },
  ];

  // Component for displaying nutrient trends
  const NutrientTrendChart = ({ nutrients }) => (
    <Box sx={{ width: '100%', height: 300, mb: 3 }}>
      <ResponsiveContainer>
        <LineChart data={trendData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          {nutrients.map((nutrient, index) => (
            <Line
              key={nutrient}
              type="monotone"
              dataKey={nutrient}
              stroke={theme.palette.sections.nutrition[`accent${index + 1}`] || sectionColors.primary}
              strokeWidth={2}
              dot={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </Box>
  );

  // Component for displaying meal scores
  const MealScoreChart = () => (
    <Box sx={{ width: '100%', height: 300, mb: 3 }}>
      <ResponsiveContainer>
        <BarChart data={trendData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis domain={[0, 100]} />
          <Tooltip />
          <Legend />
          <Bar
            dataKey="mealScore"
            fill={sectionColors.primary}
            name="Meal Score"
          />
        </BarChart>
      </ResponsiveContainer>
    </Box>
  );

  // Component for displaying nutrient distribution
  const NutrientDistributionChart = () => (
    <Box sx={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <BarChart data={trendData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="protein" stackId="a" fill={sectionColors.primary} name="Protein" />
          <Bar dataKey="carbs" stackId="a" fill={sectionColors.secondary} name="Carbs" />
          <Bar dataKey="fat" stackId="a" fill={sectionColors.accent} name="Fat" />
        </BarChart>
      </ResponsiveContainer>
    </Box>
  );

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <FormControl sx={{ minWidth: 200, ...styles.select }}>
            <InputLabel>Time Range</InputLabel>
            <Select
              value={selectedTimeRange}
              label="Time Range"
              onChange={(e) => setSelectedTimeRange(e.target.value)}
            >
              {timeRangeOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          
          <ToggleButtonGroup
            value={selectedGroup}
            exclusive
            onChange={(e, value) => value && setSelectedGroup(value)}
            size="small"
          >
            {Object.entries(NUTRIENT_GROUPS).map(([key, group]) => (
              <ToggleButton 
                key={key} 
                value={key}
                sx={styles.toggleButton}
              >
                {group.title}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        </Box>
      </Grid>

      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Nutrient Intake Trends
            </Typography>
            <NutrientTrendChart
              nutrients={NUTRIENT_GROUPS[selectedGroup].nutrients}
            />
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Meal Scores
            </Typography>
            <MealScoreChart />
          </CardContent>
        </Card>
      </Grid>

      <Grid item xs={12} md={6}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Macronutrient Distribution
            </Typography>
            <NutrientDistributionChart />
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default NutritionTrends;
