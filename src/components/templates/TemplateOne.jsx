import React from 'react';
import { Avatar, Box, Chip, Divider, Stack, Typography } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';

function TemplateOne({ data }) {
  const { personalInfo, workExperiences, education, keySkills } = data;
  const fullName = `${personalInfo.firstName || 'First'} ${personalInfo.lastName || 'Last'}`.trim();
  const initials = `${personalInfo.firstName?.[0] || 'R'}${personalInfo.lastName?.[0] || 'B'}`.toUpperCase();
  const locationParts = [
    personalInfo.address,
    personalInfo.city,
    personalInfo.state,
    personalInfo.postalCode,
  ].filter(Boolean);
  const filteredSkills = (keySkills || []).filter((s) => s && s.trim());

  return (
    <Box
      data-testid="resume-template-1"
      sx={{
        width: '100%',
        minHeight: 842,
        bgcolor: '#ffffff',
        color: '#1e293b',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Top Banner */}
      <Box
        sx={{
          bgcolor: '#1976d2',
          color: '#ffffff',
          p: 4,
          display: 'flex',
          alignItems: 'center',
          gap: 3,
        }}
      >
        <Avatar
          src={personalInfo.profileImg || undefined}
          alt={fullName}
          sx={{
            width: 76,
            height: 76,
            bgcolor: '#ffffff',
            color: '#1976d2',
            fontWeight: 700,
            fontSize: '1.5rem',
            border: '3px solid rgba(255,255,255,0.4)',
          }}
        >
          {initials}
        </Avatar>
        <Box sx={{ flex: 1 }}>
          <Typography variant="h4" sx={{ fontWeight: 700, letterSpacing: '-0.02em' }}>
            {fullName}
          </Typography>
          <Stack direction="row" flexWrap="wrap" gap={2} sx={{ mt: 1, opacity: 0.92 }}>
            {personalInfo.email && (
              <Stack direction="row" alignItems="center" gap={0.5}>
                <EmailIcon sx={{ fontSize: 15 }} />
                <Typography variant="caption">{personalInfo.email}</Typography>
              </Stack>
            )}
            {personalInfo.mobile && (
              <Stack direction="row" alignItems="center" gap={0.5}>
                <PhoneIcon sx={{ fontSize: 15 }} />
                <Typography variant="caption">{personalInfo.mobile}</Typography>
              </Stack>
            )}
            {locationParts.length > 0 && (
              <Stack direction="row" alignItems="center" gap={0.5}>
                <LocationOnIcon sx={{ fontSize: 15 }} />
                <Typography variant="caption">{locationParts.join(', ')}</Typography>
              </Stack>
            )}
          </Stack>
        </Box>
      </Box>

      {/* Body */}
      <Box sx={{ p: 4 }}>
        {personalInfo.objective && (
          <Box sx={{ mb: 3 }}>
            <Typography
              variant="subtitle1"
              sx={{
                fontWeight: 700,
                color: '#1976d2',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                fontSize: '0.85rem',
              }}
            >
              Professional Summary
            </Typography>
            <Divider sx={{ my: 1, borderColor: '#1976d2', borderBottomWidth: 2 }} />
            <Typography variant="body2" sx={{ color: '#334155', lineHeight: 1.65 }}>
              {personalInfo.objective}
            </Typography>
          </Box>
        )}

        {/* Work Experience */}
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 700,
              color: '#1976d2',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              fontSize: '0.85rem',
            }}
          >
            Work Experience
          </Typography>
          <Divider sx={{ my: 1, borderColor: '#1976d2', borderBottomWidth: 2 }} />
          <Stack spacing={2}>
            {(workExperiences || []).map((exp, idx) => (
              <Box key={exp.id || idx}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                    {exp.jobTitle || 'Job Title'}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600 }}>
                    {exp.startYear} {exp.startYear || exp.endYear ? '–' : ''} {exp.endYear}
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ color: '#475569' }}>
                  {exp.organizationName || 'Organization Name'}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Box>

        {/* Education */}
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 700,
              color: '#1976d2',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              fontSize: '0.85rem',
            }}
          >
            Education
          </Typography>
          <Divider sx={{ my: 1, borderColor: '#1976d2', borderBottomWidth: 2 }} />
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
              {education.degree || 'Degree'} {education.type ? `(${education.type})` : ''}
            </Typography>
            <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600 }}>
              {education.startYear} {education.startYear || education.endYear ? '–' : ''}{' '}
              {education.endYear}
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: '#475569' }}>
            {education.university || 'University'}
          </Typography>
        </Box>

        {/* Key Skills */}
        <Box>
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 700,
              color: '#1976d2',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              fontSize: '0.85rem',
            }}
          >
            Key Skills
          </Typography>
          <Divider sx={{ my: 1, borderColor: '#1976d2', borderBottomWidth: 2 }} />
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
            {filteredSkills.map((skill, idx) => (
              <Chip
                key={`${skill}-${idx}`}
                label={skill}
                size="small"
                sx={{
                  bgcolor: '#eff6ff',
                  color: '#1d4ed8',
                  fontWeight: 500,
                  borderRadius: 1.5,
                }}
              />
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default TemplateOne;
