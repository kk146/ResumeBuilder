import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material';
import { createAppStore } from '../redux/store';
import {
  selectTemplate,
  updateEducation,
  updateKeySkills,
  updatePersonalInfo,
  updateWorkExperiences,
} from '../redux/resumeSlice';
import theme from '../theme';
import { AppRoutes } from '../App';

const saveMock = vi.fn();
const addImageMock = vi.fn();

vi.mock('html2canvas', () => ({
  default: vi.fn().mockResolvedValue({
    width: 595,
    height: 842,
    toDataURL: () => 'data:image/png;base64,fake',
  }),
}));

vi.mock('jspdf', () => ({
  jsPDF: vi.fn().mockImplementation(() => ({
    internal: {
      pageSize: {
        getWidth: () => 595,
      },
    },
    addImage: addImageMock,
    save: saveMock,
  })),
}));

function renderPreviewWithUserData() {
  const store = createAppStore();
  store.dispatch(selectTemplate(1));
  store.dispatch(
    updatePersonalInfo({
      firstName: 'Rohan',
      lastName: 'Mehta',
      email: 'rohan@example.com',
      mobile: '9988776655',
      address: '10 Park Street',
      city: 'Mumbai',
      state: 'Maharashtra',
      postalCode: '400001',
      objective: 'Experienced React engineer focused on UI performance.',
    })
  );
  store.dispatch(
    updateWorkExperiences([
      {
        id: 1,
        jobTitle: 'Frontend Lead',
        organizationName: 'WebWorks',
        startYear: '2022',
        endYear: 'Present',
      },
    ])
  );
  store.dispatch(
    updateEducation({
      type: 'Graduation',
      university: 'Mumbai University',
      degree: 'B.Sc Computer Science',
      startYear: '2018',
      endYear: '2021',
    })
  );
  store.dispatch(updateKeySkills(['React', 'Redux', 'Material UI']));

  return {
    store,
    ...render(
      <Provider store={store}>
        <ThemeProvider theme={theme}>
          <MemoryRouter initialEntries={['/preview']}>
            <AppRoutes />
          </MemoryRouter>
        </ThemeProvider>
      </Provider>
    ),
  };
}

describe('PreviewPage', () => {
  it('renders selected template with user details, downloads PDF via jsPDF, and shows success modal', async () => {
    const user = userEvent.setup();
    renderPreviewWithUserData();

    expect(screen.getByText(/rohan mehta/i)).toBeInTheDocument();
    expect(screen.getByText(/frontend lead/i)).toBeInTheDocument();

    const fileInput = screen.getByLabelText(/resume file name/i);
    await user.clear(fileInput);
    await user.type(fileInput, 'Rohan_Resume');

    await user.click(screen.getByRole('button', { name: /save/i }));

    expect(await screen.findByText(/your resume has been successfully saved!/i)).toBeInTheDocument();
    expect(saveMock).toHaveBeenCalledWith('Rohan_Resume.pdf');
  });

  it('navigates back to Key Skills tab when Back button is clicked', async () => {
    const user = userEvent.setup();
    const { store } = renderPreviewWithUserData();

    await user.click(screen.getByRole('button', { name: /back/i }));

    expect(store.getState().resume.activeTab).toBe(3);
    expect(screen.getByRole('heading', { name: /key skills/i })).toBeInTheDocument();
  });
});
