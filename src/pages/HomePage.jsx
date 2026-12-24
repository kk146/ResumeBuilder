import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Box, Container, Grid2 as Grid, Typography } from '@mui/material';
import { selectTemplate } from '../redux/resumeSlice';
import TemplateCard from '../components/TemplateCard';

function HomePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { templates, dummyData } = useSelector((state) => state.resume);

  const handleUseTemplate = (templateId) => {
    dispatch(selectTemplate(templateId));
    navigate('/details-filling');
  };

  return (
    <Box sx={{ py: { xs: 4, md: 6 } }}>
      <Container maxWidth="lg">
        {/* Heading & Info Section */}
        <Box sx={{ mb: 5 }}>
          <Typography variant="h4" component="h1" sx={{ mb: 1, color: 'text.primary' }}>
            Templates
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 640 }}>
            Select a professionally crafted resume template to get started. Hover over any design
            and click <strong>Use Template</strong> to customize it with your own details and export
            a ready-to-share PDF.
          </Typography>
        </Box>

        {/* Four Pre-defined Templates */}
        <Grid container spacing={3.5}>
          {templates.map((template) => (
            <Grid key={template.id} size={{ xs: 12, sm: 6, md: 3 }}>
              <TemplateCard
                template={template}
                dummyData={dummyData}
                onUseTemplate={handleUseTemplate}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default HomePage;
