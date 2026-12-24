import React from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  Divider,
  Grid2 as Grid,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { setActiveTab, updateKeySkills } from '../../redux/resumeSlice';

function KeySkillsForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const keySkills = useSelector((state) => state.resume.keySkills);

  const initialSkills =
    keySkills && keySkills.length > 0
      ? keySkills.map((s) => ({ value: s }))
      : [{ value: '' }, { value: '' }, { value: '' }, { value: '' }];

  const {
    control,
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    defaultValues: {
      skills: initialSkills,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'skills',
  });

  const handleBack = () => {
    const current = getValues('skills').map((item) => item.value);
    dispatch(updateKeySkills(current));
    dispatch(setActiveTab(2));
  };

  const onSubmit = (data) => {
    const skillsList = data.skills.map((item) => item.value.trim()).filter(Boolean);
    dispatch(updateKeySkills(skillsList));
    navigate('/preview');
  };

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Typography variant="h5" sx={{ mb: 1 }}>
        Key Skills
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
        Highlight your core technical and professional skills.
      </Typography>

      <Grid container spacing={2}>
        {fields.map((field, index) => (
          <Grid key={field.id} size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label={`Skill ${index + 1}`}
              placeholder="e.g., React.js"
              error={Boolean(errors.skills?.[index]?.value)}
              helperText={errors.skills?.[index]?.value?.message}
              {...register(`skills.${index}.value`, {
                required: 'Skill is required',
                validate: (val) => val.trim().length > 0 || 'Skill cannot be blank',
              })}
              slotProps={{
                input: {
                  endAdornment:
                    fields.length > 1 ? (
                      <InputAdornment position="end">
                        <IconButton
                          size="small"
                          color="error"
                          aria-label={`Delete skill ${index + 1}`}
                          onClick={() => remove(index)}
                        >
                          <DeleteOutlineIcon fontSize="small" />
                        </IconButton>
                      </InputAdornment>
                    ) : null,
                },
              }}
            />
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 2.5 }}>
        <Button
          variant="text"
          startIcon={<AddCircleOutlineIcon />}
          onClick={() => append({ value: '' })}
        >
          Add New Skill
        </Button>
      </Box>

      <Divider sx={{ my: 3.5 }} />

      <Stack direction="row" justifyContent="space-between">
        <Button variant="outlined" onClick={handleBack}>
          Back
        </Button>
        <Button type="submit" variant="contained" color="primary">
          Preview
        </Button>
      </Stack>
    </Box>
  );
}

export default KeySkillsForm;
