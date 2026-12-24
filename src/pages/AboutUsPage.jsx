import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Container,
  Divider,
  Grid2 as Grid,
  IconButton,
  Paper,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import TwitterIcon from '@mui/icons-material/Twitter';
import EmailIcon from '@mui/icons-material/Email';

const highlights = [
  {
    icon: <AutoAwesomeIcon color="primary" fontSize="large" />,
    title: '4 Curated Templates',
    description:
      'Choose from modern, executive, minimalist, and creative layouts built to stand out to recruiters.',
  },
  {
    icon: <VerifiedUserIcon color="primary" fontSize="large" />,
    title: 'Guided Form Validation',
    description:
      'Step-by-step sections for Personal Info, Work Experience, Education, and Key Skills with real-time validation.',
  },
  {
    icon: <PictureAsPdfIcon color="primary" fontSize="large" />,
    title: 'Instant PDF Export',
    description:
      'Preview your formatted resume live, customize your filename, and download a crisp PDF in one click.',
  },
];

const socialLinks = [
  { label: 'Share on Facebook', icon: <FacebookIcon />, color: '#1877f2', href: 'https://facebook.com' },
  { label: 'Share on LinkedIn', icon: <LinkedInIcon />, color: '#0a66c2', href: 'https://linkedin.com' },
  { label: 'Share on WhatsApp', icon: <WhatsAppIcon />, color: '#25d366', href: 'https://whatsapp.com' },
  { label: 'Share on Twitter', icon: <TwitterIcon />, color: '#1da1f2', href: 'https://twitter.com' },
  { label: 'Share via Email', icon: <EmailIcon />, color: '#ea4335', href: 'mailto:?subject=Check%20out%20Resume%20Builder' },
];

function AboutUsPage() {
  return (
    <Box sx={{ py: { xs: 4, md: 6 } }}>
      <Container maxWidth="lg">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 3,
            border: '1px solid #e2e8f0',
            mb: 4,
          }}
        >
          <Grid container spacing={4} alignItems="center">
            <Grid size={{ xs: 12, md: 7 }}>
              <Typography
                variant="h3"
                component="h1"
                sx={{ fontWeight: 700, mb: 2, fontSize: { xs: '2rem', md: '2.6rem' } }}
              >
                Resume Builder
              </Typography>
              <Divider
                sx={{
                  width: 72,
                  borderBottomWidth: 4,
                  borderColor: 'primary.main',
                  borderRadius: 2,
                  mb: 3,
                }}
              />
              <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 2 }}>
                Resume Builder is a full-featured web application designed to help students,
                graduates, and experienced professionals craft clean, recruiter-ready resumes in
                minutes — without wrestling with document formatting.
              </Typography>
              <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.8, mb: 3 }}>
                Built with React, Material UI, Redux Toolkit, React Hook Form, React Router, and
                jsPDF, this Capstone project brings together responsive design, global state
                management, robust client-side form validation, and one-click PDF generation.
              </Typography>

              <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5 }}>
                Share with your friends
              </Typography>
              <Stack direction="row" spacing={1.5}>
                {socialLinks.map((social) => (
                  <Tooltip key={social.label} title={social.label}>
                    <IconButton
                      component="a"
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      sx={{
                        bgcolor: `${social.color}15`,
                        color: social.color,
                        '&:hover': {
                          bgcolor: social.color,
                          color: '#ffffff',
                        },
                      }}
                    >
                      {social.icon}
                    </IconButton>
                  </Tooltip>
                ))}
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, md: 5 }}>
              <Box
                sx={{
                  p: 4,
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #1976d2 0%, #0f766e 100%)',
                  color: '#ffffff',
                }}
              >
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 1.5 }}>
                  Build. Preview. Download.
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.92, lineHeight: 1.75, mb: 3 }}>
                  Every resume starts with a great story. Pick a template, fill out your career
                  milestones with guided validation, preview your layout in real time, and export a
                  polished PDF ready for job applications.
                </Typography>
                <Stack direction="row" spacing={3}>
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700 }}>
                      4
                    </Typography>
                    <Typography variant="caption" sx={{ opacity: 0.85 }}>
                      Templates
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700 }}>
                      100%
                    </Typography>
                    <Typography variant="caption" sx={{ opacity: 0.85 }}>
                      Client-Side PDF
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 700 }}>
                      4
                    </Typography>
                    <Typography variant="caption" sx={{ opacity: 0.85 }}>
                      Guided Steps
                    </Typography>
                  </Box>
                </Stack>
              </Box>
            </Grid>
          </Grid>
        </Paper>

        {/* Feature Highlights */}
        <Grid container spacing={3}>
          {highlights.map((item) => (
            <Grid key={item.title} size={{ xs: 12, md: 4 }}>
              <Card
                elevation={0}
                sx={{
                  height: '100%',
                  border: '1px solid #e2e8f0',
                  borderRadius: 3,
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ mb: 2 }}>{item.icon}</Box>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.65 }}>
                    {item.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default AboutUsPage;
