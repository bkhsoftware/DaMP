// src/components/RecipeCard.test.js
import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import RecipeCard from './RecipeCard';
import { ThemeProvider } from '@mui/material';
import { BrowserRouter } from 'react-router-dom';
import theme from '../styles/theme';

expect.extend(toHaveNoViolations);

describe('RecipeCard', () => {
  const mockRecipe = {
    id: 1,
    title: 'Test Recipe',
    description: 'A test recipe description',
    time: 30,
    difficulty: 'Medium',
    cuisine: 'Italian',
    rating: 4.5
  };

  const renderWithProviders = (component) => {
    return render(
      <BrowserRouter>
        <ThemeProvider theme={theme}>
          {component}
        </ThemeProvider>
      </BrowserRouter>
    );
  };

  it('should have no accessibility violations', async () => {
    const { container } = renderWithProviders(<RecipeCard {...mockRecipe} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('has accessible name for recipe title', () => {
    renderWithProviders(<RecipeCard {...mockRecipe} />);
    expect(screen.getByRole('heading', { name: 'Test Recipe' })).toBeInTheDocument();
  });

  it('has accessible text for recipe details', () => {
    renderWithProviders(<RecipeCard {...mockRecipe} />);
    const recipeDetails = screen.getByLabelText('Recipe details');
    
    // Only test for preparation time in the details section
    expect(within(recipeDetails).getByLabelText('Preparation time'))
      .toHaveTextContent('30 min');
    
    // Test difficulty in the chips section instead
    expect(screen.getByRole('status', { 
      name: `Difficulty level: ${mockRecipe.difficulty}` 
    })).toBeInTheDocument();
  });

  it('has accessible button for viewing recipe details', () => {
    renderWithProviders(<RecipeCard {...mockRecipe} />);
    expect(
      screen.getByRole('link', { 
        name: `View full recipe for ${mockRecipe.title}`
      })
    ).toBeInTheDocument();
  });

  it('has accessible image', () => {
    renderWithProviders(<RecipeCard {...mockRecipe} />);
    const recipeImage = screen.getByTestId('recipe-image');
    expect(recipeImage).toHaveAttribute('alt', mockRecipe.title);
  });

  it('has proper ARIA attributes', () => {
    renderWithProviders(<RecipeCard {...mockRecipe} />);
    
    // Check if the card has a proper article role
    const card = screen.getByRole('article');
    expect(card).toBeInTheDocument();
    expect(card).toHaveAttribute('aria-labelledby', `recipe-title-${mockRecipe.id}`);
    
    // Check cuisine chip has proper aria-label
    expect(screen.getByRole('status', { name: `Cuisine type: ${mockRecipe.cuisine}` }))
      .toBeInTheDocument();
    
    // Check difficulty chip has proper aria-label
    expect(screen.getByRole('status', { name: `Difficulty level: ${mockRecipe.difficulty}` }))
      .toBeInTheDocument();
    
    // Check rating has proper aria-label
    if (mockRecipe.rating) {
      expect(screen.getByLabelText(`Recipe rated ${mockRecipe.rating} out of 5 stars`))
        .toBeInTheDocument();
    }
  });
});
