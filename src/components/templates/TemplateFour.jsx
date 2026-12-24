import React from 'react';
import { Avatar, Box, Chip, Grid2 as Grid, Stack, Typography } from '@mui/material';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import StarOutlineIcon from '@mui/icons-material/StarOutline';

function TemplateFour({ data }) {
  const { personalInfo, workExperiences, education, keySkills } = data;
  const fullName = `${personalInfo.firstName || 'First'} ${personalInfo.lastName || 'Last'}`.trim();
  const initials = `${personalInfo.firstName?.[0] || 'R'}${personalInfo.lastName?.[0] || 'B'}`.toUpperCase();
  const locationParts = [personalInfo.city, personalInfo.state, personalInfo.postalCode].filter(
    Boolean
  );
  const filteredSkills = (keySkills || []).filter((s) => s && s.trim());

  return (
    <Box
      data-testid="resume-template-4"
      sx={{
        width: '100%',
        minHeight: 842,
        bgcolor: '#ffffff',
        color: '#134e4a',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #0f766e 0%, #115e59 100%)',
          color: '#ffffff',
          p: 4,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            {fullName}
          </Typography>
          <Typography variant="caption" sx={{ display: 'block', mt: 0.75, opacity: 0.9 }}>
            {[personalInfo.email, personalInfo.mobile].filter(Boolean).join('  |  ')}
          </Typography>
          {(personalInfo.address || locationParts.length > 0) && (
            <Typography variant="caption" sx={{ display: 'block', opacity: 0.85 }}>
              {[personalInfo.address, ...locationParts].filter(Boolean).join(', ')}
            </Typography>
          )}
        </Box>
        <Avatar
          src={personalInfo.profileImg || undefined}
          alt={fullName}
          sx={{
            width: 72,
            height: 72,
            bgcolor: '#ccfbf1',
            color: '#0f766e',
            fontWeight: 700,
            fontSize: '1.4rem',
          }}
        >
          {initials}
        </Avatar>
      </Box>

      {/* Content */}
      <Box sx={{ p: 4 }}>
        {personalInfo.objective && (
          <Box
            sx={{
              p: 2,
              mb: 3,
              bgcolor: '#f0fdfa',
              borderLeft: '4px solid #0f766e',
              borderRadius: '0 8px 8px 0',
            }}
          >
            <Typography variant="body2" sx={{ color: '#1e293b', lineHeight: 1.65 }}>
              {personalInfo.objective}
            </Typography>
          </Box>
        )}

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, sm: 7 }}>
            <Stack direction="row" alignItems="center" gap={1} sx={{ mb: 1.5 }}>
              <WorkOutlineIcon sx={{ color: '#0f766e', fontSize: 20 }} />
              <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0f766e' }}>
                Work Experience
              </Typography>
            </Stack>
            <Stack spacing={2} sx={{ mb: 3 }}>
              {(workExperiences || []).map((exp, idx) => (
                <Box
                  key={exp.id || idx}
                  sx={{ p: 1.5, borderRadius: 2, border: '1px solid #ccfbf1' }}
                >
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0f172a' }}>
                    {exp.jobTitle || 'Job Title'}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#334155' }}>
                    {exp.organizationName || 'Organization Name'}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#0f766e', fontWeight: 600 }}>
                    {exp.startYear} {exp.startYear || exp.endYear ? '–' : ''} {exp.endYear}
                  </Typography>
                </Box>
              ))}
            </Stack>

            <Stack direction="row" alignItems="center" gap={1} sx={{ mb: 1.5 }}>
              <SchoolOutlinedIcon sx={{ color: '#0f766e', fontSize: 20 }} />
              <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0f766e' }}>
                Education
              </Typography>
            </Stack>
            <Box sx={{ p: 1.5, borderRadius: 2, border: '1px solid #ccfbf1' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0f172a' }}>
                {education.degree || 'Degree'}
              </Typography>
              <Typography variant="body2" sx={{ color: '#334155' }}>
                {education.university || 'University'}{' '}
                {education.type ? `(${education.type})` : ''}
              </Typography>
              <Typography variant="caption" sx={{ color: '#0f766e', fontWeight: 600 }}>
                {education.startYear} {education.startYear || education.endYear ? '–' : ''}{' '}
                {education.endYear}
              </Typography>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 5 }}>
            <Stack direction="row" alignItems="center" gap={1} sx={{ mb: 1.5 }}>
              <StarOutlineIcon sx={{ color: '#0f766e', fontSize: 20 }} />
              <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#0f766e' }}>
                Key Skills
              </Typography>
            </Stack>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {filteredSkills.map((skill, idx) => (
                <Chip
                  key={`${skill}-${idx}`}
                  label={skill}
                  size="small"
                  sx={{
                    bgcolor: '#0f766e',
                    color: '#ffffff',
                    fontWeight: 500,
                  }}
                />
              ))}
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}

export default TemplateFour;
