import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material';
import { createAppStore } from '../redux/store';
import theme from '../theme';
import { AppRoutes } from '../App';

describe('AboutUsPage', () => {
  it('renders About Us heading, description, and share buttons', () => {
    const store = createAppStore();
    render(
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <MemoryRouter initialEntries={['/about-us']}>
            <AppRoutes />
          </MemoryRouter>
        </ThemeProvider>
      </Provider>
    );

    expect(screen.getByRole('heading', { level: 1, name: /resume builder/i })).toBeInTheDocument();
    expect(screen.getByText(/share with your friends/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/share on linkedin/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/share on whatsapp/i)).toBeInTheDocument();
  });
});
