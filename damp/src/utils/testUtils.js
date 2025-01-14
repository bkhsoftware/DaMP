// src/utils/testUtils.js
import { render } from '@testing-library/react';
import { axe } from 'jest-axe';
import { ThemeProvider } from '@mui/material';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { store } from '../store';
import theme from '../styles/theme';

export const renderWithProviders = (ui) => {
  return render(
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <BrowserRouter>
          {ui}
        </BrowserRouter>
      </ThemeProvider>
    </Provider>
  );
};

export const checkAccessibility = async (ui) => {
  const { container } = renderWithProviders(ui);
  const results = await axe(container);
  expect(results).toHaveNoViolations();
  return container;
};
