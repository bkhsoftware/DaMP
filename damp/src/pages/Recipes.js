import React from 'react';
import { Typography, Container } from '@mui/material';

const Recipes = () => {
  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Recipes
      </Typography>
      <Typography variant="body1">
        Browse and search for recipes here. This feature is coming soon!
      </Typography>
    </Container>
  );
};

export default Recipes;
