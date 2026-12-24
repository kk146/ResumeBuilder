import React from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import {
  Box,
  Button,
  Divider,
  Grid2 as Grid,
  IconButton,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { setActiveTab, updateWorkExperiences } from '../../redux/resumeSlice';

function WorkExperienceForm() {
  const dispatch = useDispatch();
  const workExperiences = useSelector((state) => state.resume.workExperiences);

  const {
    control,
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    defaultValues: {
      experiences:
        workExperiences && workExperiences.length > 0
          ? workExperiences
          : [{ id: 1, jobTitle: '', organizationName: '', startYear: '', endYear: '' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'experiences',
  });

  const handleBack = () => {
    const current = getValues('experiences');
    dispatch(
      updateWorkExperiences(current.map((exp, idx) => ({ ...exp, id: exp.id || idx + 1 })))
    );
    dispatch(setActiveTab(0));
  };

  const onSubmit = (data) => {
    const formatted = data.experiences.map((exp, idx) => ({
      ...exp,
      id: exp.id || idx + 1,
    }));
    dispatch(updateWorkExperiences(formatted));
    dispatch(setActiveTab(2));
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Typography variant="h5" sx={{ mb: 1 }}>
        Work Experience
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
        Add your relevant work history, starting with your most recent role.
      </Typography>

      <Stack spacing={3}>
        {fields.map((field, index) => (
          <Box
            key={field.id}
            sx={{
              p: 2.5,
              borderRadius: 2,
              border: '1px solid #e2e8f0',
              bgcolor: '#f8fafc',
            }}
          >
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                Experience {index + 1}
              </Typography>
              {fields.length > 1 && (
                <IconButton
                  color="error"
                  size="small"
                  aria-label={`Remove experience ${index + 1}`}
                  onClick={() => remove(index)}
                >
                  <DeleteOutlineIcon />
                </IconButton>
              )}
            </Stack>

            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Job Title"
                  placeholder="e.g., Frontend Developer"
                  error={Boolean(errors.experiences?.[index]?.jobTitle)}
                  helperText={errors.experiences?.[index]?.jobTitle?.message}
                  {...register(`experiences.${index}.jobTitle`, {
                    required: 'Job title is required',
                  })}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Organization Name"
                  placeholder="e.g., TechNova Solutions"
                  error={Boolean(errors.experiences?.[index]?.organizationName)}
                  helperText={errors.experiences?.[index]?.organizationName?.message}
                  {...register(`experiences.${index}.organizationName`, {
                    required: 'Organization name is required',
                  })}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Start Year"
                  placeholder="e.g., 2022"
                  error={Boolean(errors.experiences?.[index]?.startYear)}
                  helperText={errors.experiences?.[index]?.startYear?.message}
                  {...register(`experiences.${index}.startYear`, {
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
                  placeholder="e.g., 2025 or Present"
                  error={Boolean(errors.experiences?.[index]?.endYear)}
                  helperText={errors.experiences?.[index]?.endYear?.message}
                  {...register(`experiences.${index}.endYear`, {
                    required: 'End year is required',
                    pattern: {
                      value: /^((19|20)\d{2}|Present)$/i,
                      message: 'Enter a 4-digit year or Present',
                    },
                  })}
                />
              </Grid>
            </Grid>
          </Box>
        ))}
      </Stack>

      <Box sx={{ mt: 2.5, textAlign: 'center' }}>
        <Button
          variant="text"
          startIcon={<AddCircleOutlineIcon />}
          onClick={() =>
            append({
              id: Date.now(),
              jobTitle: '',
              organizationName: '',
              startYear: '',
              endYear: '',
            })
          }
        >
          Add New Experience
        </Button>
      </Box>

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

export default WorkExperienceForm;
