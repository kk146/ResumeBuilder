import React from 'react';
import { Box, Divider, Stack, Typography } from '@mui/material';

function TemplateThree({ data }) {
  const { personalInfo, workExperiences, education, keySkills } = data;
  const fullName = `${personalInfo.firstName || 'First'} ${personalInfo.lastName || 'Last'}`.trim();
  const locationParts = [personalInfo.city, personalInfo.state, personalInfo.postalCode].filter(
    Boolean
  );
  const contactLine = [personalInfo.email, personalInfo.mobile, locationParts.join(', ')].filter(
    Boolean
  );
  const filteredSkills = (keySkills || []).filter((s) => s && s.trim());

  return (
    <Box
      data-testid="resume-template-3"
      sx={{
        width: '100%',
        minHeight: 842,
        bgcolor: '#ffffff',
        color: '#1e1b4b',
        p: 5,
        borderTop: '6px solid #7c3aed',
      }}
    >
      {/* Centered Header */}
      <Box sx={{ textAlign: 'center', mb: 3 }}>
        <Typography
          variant="h4"
          sx={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontWeight: 700,
            color: '#1e1b4b',
            letterSpacing: '0.02em',
          }}
        >
          {fullName}
        </Typography>
        {personalInfo.address && (
          <Typography variant="caption" sx={{ display: 'block', color: '#64748b', mt: 0.5 }}>
            {personalInfo.address}
          </Typography>
        )}
        <Typography variant="caption" sx={{ color: '#4c1d95', fontWeight: 500 }}>
          {contactLine.join('  •  ')}
        </Typography>
      </Box>

      <Divider sx={{ mb: 3, borderColor: '#ddd6fe' }} />

      {/* Objective */}
      {personalInfo.objective && (
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="subtitle2"
            sx={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontWeight: 700,
              color: '#7c3aed',
              mb: 1,
              fontSize: '1rem',
            }}
          >
            Objective
          </Typography>
          <Typography variant="body2" sx={{ color: '#334155', lineHeight: 1.7 }}>
            {personalInfo.objective}
          </Typography>
        </Box>
      )}

      {/* Experience */}
      <Box sx={{ mb: 3 }}>
        <Typography
          variant="subtitle2"
          sx={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontWeight: 700,
            color: '#7c3aed',
            mb: 1.5,
            fontSize: '1rem',
          }}
        >
          Professional Experience
        </Typography>
        <Stack spacing={2}>
          {(workExperiences || []).map((exp, idx) => (
            <Box key={exp.id || idx}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                  {exp.jobTitle || 'Job Title'}
                </Typography>
                <Typography variant="caption" sx={{ color: '#6d28d9', fontWeight: 600 }}>
                  {exp.startYear} {exp.startYear || exp.endYear ? '–' : ''} {exp.endYear}
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ color: '#475569', fontStyle: 'italic' }}>
                {exp.organizationName || 'Organization Name'}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Box>

      <Divider sx={{ my: 2.5, borderColor: '#ede9fe' }} />

      {/* Education */}
      <Box sx={{ mb: 3 }}>
        <Typography
          variant="subtitle2"
          sx={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontWeight: 700,
            color: '#7c3aed',
            mb: 1,
            fontSize: '1rem',
          }}
        >
          Education
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
            {education.degree || 'Degree'}
          </Typography>
          <Typography variant="caption" sx={{ color: '#6d28d9', fontWeight: 600 }}>
            {education.startYear} {education.startYear || education.endYear ? '–' : ''}{' '}
            {education.endYear}
          </Typography>
        </Box>
        <Typography variant="body2" sx={{ color: '#475569' }}>
          {education.university || 'University'} {education.type ? `— ${education.type}` : ''}
        </Typography>
      </Box>

      <Divider sx={{ my: 2.5, borderColor: '#ede9fe' }} />

      {/* Key Skills */}
      <Box>
        <Typography
          variant="subtitle2"
          sx={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontWeight: 700,
            color: '#7c3aed',
            mb: 1,
            fontSize: '1rem',
          }}
        >
          Key Skills
        </Typography>
        <Typography variant="body2" sx={{ color: '#334155', lineHeight: 1.8 }}>
          {filteredSkills.join('  •  ')}
        </Typography>
      </Box>
    </Box>
  );
}

export default TemplateThree;
