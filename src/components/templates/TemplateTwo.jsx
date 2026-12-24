import React from 'react';
import { Avatar, Box, Divider, Stack, Typography } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';

function TemplateTwo({ data }) {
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
      data-testid="resume-template-2"
      sx={{
        width: '100%',
        minHeight: 842,
        display: 'flex',
        bgcolor: '#ffffff',
        color: '#1e293b',
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Left Sidebar */}
      <Box
        sx={{
          width: '34%',
          bgcolor: '#1e293b',
          color: '#f8fafc',
          p: 3,
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
        }}
      >
        <Box sx={{ textAlign: 'center', pt: 1 }}>
          <Avatar
            src={personalInfo.profileImg || undefined}
            alt={fullName}
            sx={{
              width: 84,
              height: 84,
              mx: 'auto',
              mb: 1.5,
              bgcolor: '#38bdf8',
              color: '#0f172a',
              fontWeight: 700,
              fontSize: '1.6rem',
            }}
          >
            {initials}
          </Avatar>
          <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
            {fullName}
          </Typography>
        </Box>

        <Box>
          <Typography
            variant="caption"
            sx={{
              color: '#38bdf8',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
            }}
          >
            Contact
          </Typography>
          <Divider sx={{ my: 1, borderColor: 'rgba(255,255,255,0.15)' }} />
          <Stack spacing={1.2}>
            {personalInfo.email && (
              <Stack direction="row" alignItems="center" gap={1}>
                <EmailIcon sx={{ fontSize: 15, color: '#38bdf8' }} />
                <Typography variant="caption" sx={{ wordBreak: 'break-all' }}>
                  {personalInfo.email}
                </Typography>
              </Stack>
            )}
            {personalInfo.mobile && (
              <Stack direction="row" alignItems="center" gap={1}>
                <PhoneIcon sx={{ fontSize: 15, color: '#38bdf8' }} />
                <Typography variant="caption">{personalInfo.mobile}</Typography>
              </Stack>
            )}
            {locationParts.length > 0 && (
              <Stack direction="row" alignItems="flex-start" gap={1}>
                <LocationOnIcon sx={{ fontSize: 15, color: '#38bdf8', mt: 0.2 }} />
                <Typography variant="caption">{locationParts.join(', ')}</Typography>
              </Stack>
            )}
          </Stack>
        </Box>

        <Box>
          <Typography
            variant="caption"
            sx={{
              color: '#38bdf8',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
            }}
          >
            Key Skills
          </Typography>
          <Divider sx={{ my: 1, borderColor: 'rgba(255,255,255,0.15)' }} />
          <Stack spacing={0.8}>
            {filteredSkills.map((skill, idx) => (
              <Typography key={`${skill}-${idx}`} variant="caption" sx={{ color: '#e2e8f0' }}>
                • {skill}
              </Typography>
            ))}
          </Stack>
        </Box>
      </Box>

      {/* Main Content */}
      <Box sx={{ width: '66%', p: 4 }}>
        {personalInfo.objective && (
          <Box sx={{ mb: 3.5 }}>
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 700,
                color: '#0f172a',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              Profile
            </Typography>
            <Divider sx={{ my: 1, borderColor: '#38bdf8', borderBottomWidth: 2, width: 48 }} />
            <Typography variant="body2" sx={{ color: '#475569', lineHeight: 1.65 }}>
              {personalInfo.objective}
            </Typography>
          </Box>
        )}

        <Box sx={{ mb: 3.5 }}>
          <Typography
            variant="subtitle2"
            sx={{
              fontWeight: 700,
              color: '#0f172a',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
            }}
          >
            Experience
          </Typography>
          <Divider sx={{ my: 1, borderColor: '#38bdf8', borderBottomWidth: 2, width: 48 }} />
          <Stack spacing={2.5} sx={{ mt: 1.5 }}>
            {(workExperiences || []).map((exp, idx) => (
              <Box
                key={exp.id || idx}
                sx={{ pl: 2, borderLeft: '2px solid #cbd5e1' }}
              >
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0f172a' }}>
                  {exp.jobTitle || 'Job Title'}
                </Typography>
                <Typography variant="body2" sx={{ color: '#334155', fontWeight: 500 }}>
                  {exp.organizationName || 'Organization Name'}
                </Typography>
                <Typography variant="caption" sx={{ color: '#64748b' }}>
                  {exp.startYear} {exp.startYear || exp.endYear ? '–' : ''} {exp.endYear}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Box>

        <Box>
          <Typography
            variant="subtitle2"
            sx={{
              fontWeight: 700,
              color: '#0f172a',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
            }}
          >
            Education
          </Typography>
          <Divider sx={{ my: 1, borderColor: '#38bdf8', borderBottomWidth: 2, width: 48 }} />
          <Box sx={{ pl: 2, borderLeft: '2px solid #cbd5e1', mt: 1.5 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#0f172a' }}>
              {education.degree || 'Degree'}
            </Typography>
            <Typography variant="body2" sx={{ color: '#334155' }}>
              {education.university || 'University'} {education.type ? `• ${education.type}` : ''}
            </Typography>
            <Typography variant="caption" sx={{ color: '#64748b' }}>
              {education.startYear} {education.startYear || education.endYear ? '–' : ''}{' '}
              {education.endYear}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default TemplateTwo;
