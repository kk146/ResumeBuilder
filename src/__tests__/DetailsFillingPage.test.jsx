import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material';
import { createAppStore } from '../redux/store';
import theme from '../theme';
import { AppRoutes } from '../App';

function renderDetailsPage() {
  const store = createAppStore();
  return {
    store,
    ...render(
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <MemoryRouter initialEntries={['/details-filling']}>
            <AppRoutes />
          </MemoryRouter>
        </ThemeProvider>
      </Provider>
    ),
  };
}

describe('DetailsFillingPage', () => {
  it('renders Personal Info by default and validates required fields with react-hook-form', async () => {
    const user = userEvent.setup();
    renderDetailsPage();

    expect(screen.getByRole('heading', { name: /personal information/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /next/i }));

    expect(await screen.findByText(/first name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/last name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/email is required/i)).toBeInTheDocument();
  });

  it('switches between Work Experience, Education, and Key Skills tabs', async () => {
    const user = userEvent.setup();
    renderDetailsPage();

    await user.click(screen.getByRole('tab', { name: /work experience/i }));
    expect(screen.getByRole('heading', { name: /work experience/i })).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /education/i }));
    expect(screen.getByRole('heading', { name: /education details/i })).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /key skills/i }));
    expect(screen.getByRole('heading', { name: /key skills/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /preview/i })).toBeInTheDocument();
  });

  it('advances from Personal Info to Work Experience when valid data is submitted', async () => {
    const user = userEvent.setup();
    const { store } = renderDetailsPage();

    await user.type(screen.getByLabelText(/first name/i), 'Ananya');
    await user.type(screen.getByLabelText(/last name/i), 'Verma');
    await user.type(screen.getByLabelText(/email/i), 'ananya@example.com');
    await user.type(screen.getByLabelText(/mobile/i), '9876543210');
    await user.type(screen.getByLabelText(/address/i), '12 MG Road');
    await user.type(screen.getByLabelText(/city/i), 'Pune');
    await user.type(screen.getByLabelText(/state/i), 'Maharashtra');
    await user.type(screen.getByLabelText(/postal code/i), '411001');
    await user.type(
      screen.getByLabelText(/objective/i),
      'Motivated full stack developer building modern React applications.'
    );

    await user.click(screen.getByRole('button', { name: /next/i }));

    expect(await screen.findByRole('heading', { name: /work experience/i })).toBeInTheDocument();
    expect(store.getState().resume.personalInfo.firstName).toBe('Ananya');
  });
});
