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

function renderApp(initialRoute = '/') {
  const store = createAppStore();
  return {
    store,
    ...render(
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <MemoryRouter initialEntries={[initialRoute]}>
            <AppRoutes />
          </MemoryRouter>
        </ThemeProvider>
      </Provider>
    ),
  };
}

describe('HomePage', () => {
  it('renders header navigation and all 4 predefined templates', () => {
    renderApp('/');
    expect(screen.getByRole('heading', { name: /templates/i })).toBeInTheDocument();
    expect(screen.getByTestId('template-card-1')).toBeInTheDocument();
    expect(screen.getByTestId('template-card-2')).toBeInTheDocument();
    expect(screen.getByTestId('template-card-3')).toBeInTheDocument();
    expect(screen.getByTestId('template-card-4')).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /use template/i })).toHaveLength(4);
  });

  it('selects template and navigates to Details Filling page when clicking Use Template', async () => {
    const user = userEvent.setup();
    const { store } = renderApp('/');

    const useButtons = screen.getAllByRole('button', { name: /use template/i });
    await user.click(useButtons[1]);

    expect(store.getState().resume.selectedTemplateId).toBe(2);
    expect(screen.getByRole('heading', { name: /personal information/i })).toBeInTheDocument();
  });
});
