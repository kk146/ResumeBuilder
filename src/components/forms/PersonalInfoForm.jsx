import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Avatar,
  Box,
  Button,
  Divider,
  Grid2 as Grid,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import { setActiveTab, updatePersonalInfo } from '../../redux/resumeSlice';

function PersonalInfoForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const personalInfo = useSelector((state) => state.resume.personalInfo);
  const [profileImg, setProfileImg] = useState(personalInfo.profileImg || '');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: personalInfo.firstName || '',
      lastName: personalInfo.lastName || '',
      email: personalInfo.email || '',
      mobile: personalInfo.mobile || '',
      address: personalInfo.address || '',
      city: personalInfo.city || '',
      state: personalInfo.state || '',
      postalCode: personalInfo.postalCode || '',
      objective: personalInfo.objective || '',
    },
  });

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setProfileImg(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const onSubmit = (data) => {
    dispatch(updatePersonalInfo({ ...data, profileImg }));
    dispatch(setActiveTab(1));
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Typography variant="h5" sx={{ mb: 1 }}>
        Personal Information
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
        Fill in your contact details and a short professional objective.
      </Typography>

      {/* Profile Photo Upload */}
      <Stack direction="row" alignItems="center" spacing={2.5} sx={{ mb: 3 }}>
        <Avatar
          src={profileImg || undefined}
          sx={{ width: 68, height: 68, bgcolor: 'primary.light', fontSize: '1.4rem' }}
        >
          {(personalInfo.firstName?.[0] || 'U').toUpperCase()}
        </Avatar>
        <Box>
          <Button
            component="label"
            variant="outlined"
            size="small"
            startIcon={<PhotoCameraIcon />}
          >
            Change Profile Photo
            <input type="file" hidden accept="image/*" onChange={handleImageChange} />
          </Button>
          <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary', mt: 0.5 }}>
            Optional • JPG or PNG
          </Typography>
        </Box>
      </Stack>

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="First Name"
            placeholder="e.g., Aarav"
            error={Boolean(errors.firstName)}
            helperText={errors.firstName?.message}
            {...register('firstName', {
              required: 'First name is required',
              minLength: { value: 2, message: 'Must be at least 2 characters' },
            })}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="Last Name"
            placeholder="e.g., Sharma"
            error={Boolean(errors.lastName)}
            helperText={errors.lastName?.message}
            {...register('lastName', {
              required: 'Last name is required',
              minLength: { value: 2, message: 'Must be at least 2 characters' },
            })}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="Email"
            type="email"
            placeholder="e.g., aarav@example.com"
            error={Boolean(errors.email)}
            helperText={errors.email?.message}
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email address',
              },
            })}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <TextField
            fullWidth
            label="Mobile"
            placeholder="e.g., +91 9876543210"
            error={Boolean(errors.mobile)}
            helperText={errors.mobile?.message}
            {...register('mobile', {
              required: 'Mobile number is required',
              pattern: {
                value: /^[+\d\s()-]{7,18}$/,
                message: 'Enter a valid mobile number',
              },
            })}
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            label="Address"
            placeholder="Street address, apartment, etc."
            error={Boolean(errors.address)}
            helperText={errors.address?.message}
            {...register('address', {
              required: 'Address is required',
            })}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <TextField
            fullWidth
            label="City"
            placeholder="e.g., Bengaluru"
            error={Boolean(errors.city)}
            helperText={errors.city?.message}
            {...register('city', {
              required: 'City is required',
            })}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <TextField
            fullWidth
            label="State"
            placeholder="e.g., Karnataka"
            error={Boolean(errors.state)}
            helperText={errors.state?.message}
            {...register('state', {
              required: 'State is required',
            })}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 4 }}>
          <TextField
            fullWidth
            label="Postal Code"
            placeholder="e.g., 560038"
            error={Boolean(errors.postalCode)}
            helperText={errors.postalCode?.message}
            {...register('postalCode', {
              required: 'Postal code is required',
              pattern: {
                value: /^[A-Za-z0-9\s-]{4,10}$/,
                message: 'Enter a valid postal code',
              },
            })}
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            multiline
            rows={4}
            label="Objective"
            placeholder="Write a brief summary of your career goals and strengths..."
            error={Boolean(errors.objective)}
            helperText={errors.objective?.message}
            {...register('objective', {
              required: 'Objective is required',
              minLength: { value: 20, message: 'Objective should be at least 20 characters' },
            })}
          />
        </Grid>
      </Grid>

      <Divider sx={{ my: 3.5 }} />

      <Stack direction="row" justifyContent="space-between">
        <Button variant="outlined" onClick={() => navigate('/')}>
          Back
        </Button>
        <Button type="submit" variant="contained">
          Next
        </Button>
      </Stack>
    </Box>
  );
}

export default PersonalInfoForm;
