// src/pages/MealPlanner.test.js
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material';
import { axe, toHaveNoViolations } from 'jest-axe';
import MealPlanner from './MealPlanner';
import { store } from '../store';
import theme from '../styles/theme';

expect.extend(toHaveNoViolations);

describe('MealPlanner', () => {
  const renderWithProviders = (component) => {
    return render(
      <Provider store={store}>
        <BrowserRouter>
          <ThemeProvider theme={theme}>
            {component}
          </ThemeProvider>
        </BrowserRouter>
      </Provider>
    );
  };

  it('should have no accessibility violations', async () => {
    const { container } = renderWithProviders(<MealPlanner />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('renders all main sections with proper ARIA labels', () => {
    renderWithProviders(<MealPlanner />);
    
    // Check header section
    expect(screen.getByRole('heading', { name: /meal planner/i })).toBeInTheDocument();
    
    // Check main action buttons
    expect(screen.getByRole('button', { name: /generate new plan/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /view calendar/i })).toBeInTheDocument();
  });

  it('has proper tab navigation structure', () => {
    renderWithProviders(<MealPlanner />);
    
    const tabList = screen.getByRole('tablist');
    expect(tabList).toBeInTheDocument();
    
    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(3);
    expect(tabs[0]).toHaveAccessibleName(/meals/i);
    expect(tabs[1]).toHaveAccessibleName(/nutrition/i);
    expect(tabs[2]).toHaveAccessibleName(/shopping list/i);
  });

  it('ensures all interactive elements are keyboard accessible', () => {
    renderWithProviders(<MealPlanner />);
    
    const generateButton = screen.getByRole('button', { name: /generate new plan/i });
    generateButton.focus();
    expect(document.activeElement).toBe(generateButton);
    
    const tabs = screen.getAllByRole('tab');
    tabs.forEach(tab => {
      tab.focus();
      expect(document.activeElement).toBe(tab);
    });
  });

  it('shows loading state with appropriate ARIA labels', async () => {
    renderWithProviders(<MealPlanner />);
    
    const generateButton = screen.getByRole('button', { name: /generate new plan/i });
    fireEvent.click(generateButton);
    
    await waitFor(() => {
      const progressBar = screen.getByRole('progressbar');
      expect(progressBar).toBeInTheDocument();
      expect(progressBar).toHaveAccessibleName();
    });
  });

  it('provides appropriate feedback for error states', async () => {
    renderWithProviders(<MealPlanner />);
    
    // Mock an error state
    jest.spyOn(console, 'error').mockImplementation(() => {});
    
    const generateButton = screen.getByRole('button', { name: /generate new plan/i });
    fireEvent.click(generateButton);
    
    await waitFor(() => {
      const alert = screen.getByRole('alert');
      expect(alert).toBeInTheDocument();
      expect(alert).toHaveAccessibleName();
    });
  });

  it('ensures meal cards are properly labeled and structured', async () => {
    renderWithProviders(<MealPlanner />);
    
    // Wait for meal cards to render
    await waitFor(() => {
      const articles = screen.getAllByRole('article');
      articles.forEach(article => {
        expect(article).toHaveAttribute('aria-labelledby');
        const heading = article.querySelector('h2');
        expect(heading).toBeInTheDocument();
      });
    });
  });

  it('provides appropriate ARIA labels for expandable content', async () => {
    renderWithProviders(<MealPlanner />);
    
    await waitFor(() => {
      const expandButtons = screen.getAllByRole('button', { name: /expand/i });
      expandButtons.forEach(button => {
        expect(button).toHaveAttribute('aria-expanded');
        fireEvent.click(button);
        expect(button).toHaveAttribute('aria-expanded', 'true');
      });
    });
  });
});
