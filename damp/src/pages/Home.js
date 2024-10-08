// src/pages/Home.js
import React from 'react';
import { Grid, Card, CardContent, Typography, Button, Avatar } from '@mui/material';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Typography variant="h5">Welcome, [User]!</Typography>
            <Avatar alt="User" src="/static/images/avatar/1.jpg" />
            {/* Add notification toggle and settings/logout buttons */}
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12}>
        <Grid container spacing={2}>
          <Grid item xs={4}>
            <Button component={Link} to="/meal-planner" variant="contained" fullWidth>
              Meal Planner
            </Button>
          </Grid>
          <Grid item xs={4}>
            <Button component={Link} to="/recipe-search" variant="contained" fullWidth>
              Recipe Search
            </Button>
          </Grid>
          <Grid item xs={4}>
            <Button component={Link} to="/shopping-list" variant="contained" fullWidth>
              Shopping List
            </Button>
          </Grid>
        </Grid>
      </Grid>
      {/* Add Quick Access Buttons */}
      {/* Add Today's Recommendations */}
      <Grid item xs={12}>
        <Button component={Link} to="/about" variant="text" fullWidth>
          About & Feedback
        </Button>
      </Grid>
    </Grid>
  );
};

export default Home;
