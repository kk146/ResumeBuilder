import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  Container,
  Grid2 as Grid,
  Paper,
  Tab,
  Tabs,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import PsychologyOutlinedIcon from '@mui/icons-material/PsychologyOutlined';
import { setActiveTab } from '../redux/resumeSlice';
import PersonalInfoForm from '../components/forms/PersonalInfoForm';
import WorkExperienceForm from '../components/forms/WorkExperienceForm';
import EducationForm from '../components/forms/EducationForm';
import KeySkillsForm from '../components/forms/KeySkillsForm';

const tabItems = [
  { label: 'Personal Info', icon: <PersonOutlineIcon fontSize="small" /> },
  { label: 'Work Experience', icon: <WorkOutlineIcon fontSize="small" /> },
  { label: 'Education', icon: <SchoolOutlinedIcon fontSize="small" /> },
  { label: 'Key Skills', icon: <PsychologyOutlinedIcon fontSize="small" /> },
];

function DetailsFillingPage() {
  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.resume.activeTab);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleTabChange = (_event, newValue) => {
    dispatch(setActiveTab(newValue));
  };

  const renderActiveForm = () => {
    switch (activeTab) {
      case 0:
        return <PersonalInfoForm />;
      case 1:
        return <WorkExperienceForm />;
      case 2:
        return <EducationForm />;
      case 3:
        return <KeySkillsForm />;
      default:
        return <PersonalInfoForm />;
    }
  };

  return (
    <Box sx={{ py: { xs: 3, md: 5 } }}>
      <Container maxWidth="lg">
        <Grid container spacing={3.5} alignItems="flex-start">
          {/* Section Navigation Tab Bar */}
          <Grid size={{ xs: 12, md: 3 }}>
            <Paper
              elevation={0}
              sx={{
                borderRadius: 3,
                border: '1px solid #e2e8f0',
                overflow: 'hidden',
              }}
            >
              <Tabs
                orientation={isMobile ? 'horizontal' : 'vertical'}
                variant={isMobile ? 'scrollable' : 'standard'}
                scrollButtons="auto"
                value={activeTab}
                onChange={handleTabChange}
                aria-label="Resume details sections"
                sx={{
                  '& .MuiTab-root': {
                    justifyContent: 'flex-start',
                    minHeight: 54,
                    px: 2.5,
                    fontWeight: 600,
                    textAlign: 'left',
                    borderBottom: isMobile ? 'none' : '1px solid #f1f5f9',
                  },
                  '& .Mui-selected': {
                    bgcolor: 'rgba(25, 118, 210, 0.08)',
                    color: 'primary.main',
                  },
                }}
              >
                {tabItems.map((tab) => (
                  <Tab
                    key={tab.label}
                    icon={tab.icon}
                    iconPosition="start"
                    label={tab.label}
                  />
                ))}
              </Tabs>
            </Paper>
          </Grid>

          {/* Active Details Form on Right Side */}
          <Grid size={{ xs: 12, md: 9 }}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, md: 4 },
                borderRadius: 3,
                border: '1px solid #e2e8f0',
              }}
            >
              {renderActiveForm()}
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default DetailsFillingPage;
