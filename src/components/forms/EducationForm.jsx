import React from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  Button,
  Divider,
  Grid2 as Grid,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { setActiveTab, updateEducation } from '../../redux/resumeSlice';

const educationTypes = ['Graduation', 'Post Graduation', 'Diploma', 'High School'];

function EducationForm() {
  const dispatch = useDispatch();
  const education = useSelector((state) => state.resume.education);

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    defaultValues: {
      type: education.type || 'Graduation',
      university: education.university || '',
      degree: education.degree || '',
      startYear: education.startYear || '',
      endYear: education.endYear || '',
    },
  });

  const handleBack = () => {
    dispatch(updateEducation(getValues()));
    dispatch(setActiveTab(1));
  };

  const onSubmit = (data) => {
    dispatch(updateEducation(data));
    dispatch(setActiveTab(3));
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Typography variant="h5" sx={{ mb: 1 }}>
        Education Details
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
        Provide your highest or most relevant academic qualification.
      </Typography>

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            select
            fullWidth
            label="Type"
            defaultValue={education.type || 'Graduation'}
            error={Boolean(errors.type)}
            helperText={errors.type?.message}
            {...register('type', { required: 'Education type is required' })}
          >
            {educationTypes.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="University"
            placeholder="e.g., Visvesvaraya Technological University"
            error={Boolean(errors.university)}
            helperText={errors.university?.message}
            {...register('university', { required: 'University is required' })}
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            label="Degree"
            placeholder="e.g., B.E. in Computer Science"
            error={Boolean(errors.degree)}
            helperText={errors.degree?.message}
            {...register('degree', { required: 'Degree is required' })}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="Start Year"
            placeholder="e.g., 2017"
            error={Boolean(errors.startYear)}
            helperText={errors.startYear?.message}
            {...register('startYear', {
              required: 'Start year is required',
              pattern: {
                value: /^(19|20)\d{2}$/,
                message: 'Enter a valid 4-digit year',
              },
            })}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="End Year"
            placeholder="e.g., 2021"
            error={Boolean(errors.endYear)}
            helperText={errors.endYear?.message}
            {...register('endYear', {
              required: 'End year is required',
              pattern: {
                value: /^((19|20)\d{2}|Present)$/i,
                message: 'Enter a 4-digit year or Present',
              },
            })}
          />
        </Grid>
      </Grid>

      <Divider sx={{ my: 3.5 }} />

      <Stack direction="row" justifyContent="space-between">
        <Button variant="outlined" onClick={handleBack}>
          Back
        </Button>
        <Button type="submit" variant="contained">
          Next
        </Button>
      </Stack>
    </Box>
  );
}

export default EducationForm;
