import React, { useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Grid2 as Grid,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DownloadIcon from '@mui/icons-material/Download';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { setActiveTab } from '../redux/resumeSlice';
import TemplateRenderer from '../components/templates/TemplateRenderer';
import SuccessModal from '../components/SuccessModal';

function PreviewPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const resumeRef = useRef(null);

  const {
    selectedTemplateId,
    personalInfo,
    workExperiences,
    education,
    keySkills,
    dummyData,
  } = useSelector((state) => state.resume);

  const hasUserDetails = Boolean(
    personalInfo.firstName ||
      personalInfo.lastName ||
      personalInfo.email ||
      workExperiences.some((w) => w.jobTitle) ||
      education.degree ||
      keySkills.some((s) => s && s.trim())
  );

  const resumeData = hasUserDetails
    ? { personalInfo, workExperiences, education, keySkills }
    : dummyData;

  const defaultName = personalInfo.firstName
    ? `${personalInfo.firstName}_${personalInfo.lastName || 'Resume'}`.replace(/\s+/g, '_')
    : 'My_Resume';

  const [fileName, setFileName] = useState(defaultName);
  const [fileError, setFileError] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [exportError, setExportError] = useState('');

  const handleBack = () => {
    dispatch(setActiveTab(3));
    navigate('/details-filling');
  };

  const handleSavePdf = async () => {
    const trimmedName = fileName.trim();
    if (!trimmedName) {
      setFileError('Please enter a file name for your resume');
      return;
    }

    setFileError('');
    setExportError('');
    setIsGenerating(true);

    try {
      const element = resumeRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'pt', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${trimmedName}.pdf`);
      setShowSuccessModal(true);
    } catch (err) {
      setExportError('Failed to generate PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Box sx={{ py: { xs: 3, md: 5 } }}>
      <Container maxWidth="lg">
        <Typography variant="h4" component="h1" sx={{ mb: 1 }}>
          Resume Preview
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
          Review your resume below, enter a file name, and click Save to download it as a PDF.
        </Typography>

        {!hasUserDetails && (
          <Alert severity="info" sx={{ mb: 3 }}>
            Showing sample preview data. Fill in your details on the Details Filling page to
            personalize your resume.
          </Alert>
        )}

        <Grid container spacing={4} alignItems="flex-start">
          {/* Left Side: Rendered Selected Template */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Paper
              elevation={2}
              sx={{
                overflow: 'hidden',
                borderRadius: 2,
                border: '1px solid #e2e8f0',
                bgcolor: '#ffffff',
              }}
            >
              <Box ref={resumeRef} data-testid="resume-preview-container">
                <TemplateRenderer templateId={selectedTemplateId} data={resumeData} />
              </Box>
            </Paper>
          </Grid>

          {/* Right Side: File Name & Save/Back Actions */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 3,
                border: '1px solid #e2e8f0',
                position: { md: 'sticky' },
                top: { md: 92 },
              }}
            >
              <Typography variant="h6" sx={{ mb: 1 }}>
                Create File Name
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2.5 }}>
                Choose a file name for your downloadable PDF resume.
              </Typography>

              <TextField
                fullWidth
                label="Resume File Name"
                value={fileName}
                onChange={(e) => {
                  setFileName(e.target.value);
                  if (fileError) setFileError('');
                }}
                error={Boolean(fileError)}
                helperText={fileError || 'Will be saved with .pdf extension'}
                sx={{ mb: 3 }}
              />

              {exportError && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  {exportError}
                </Alert>
              )}

              <Stack direction="row" spacing={2}>
                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<ArrowBackIcon />}
                  onClick={handleBack}
                  disabled={isGenerating}
                >
                  Back
                </Button>
                <Button
                  variant="contained"
                  fullWidth
                  startIcon={
                    isGenerating ? <CircularProgress size={18} color="inherit" /> : <DownloadIcon />
                  }
                  onClick={handleSavePdf}
                  disabled={isGenerating}
                >
                  {isGenerating ? 'Saving...' : 'Save'}
                </Button>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      <SuccessModal
        open={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        fileName={fileName.trim() || 'My_Resume'}
      />
    </Box>
  );
}

export default PreviewPage;
