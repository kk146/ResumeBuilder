import React from 'react';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  Typography,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

function SuccessModal({ open, onClose, fileName }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      aria-labelledby="save-success-title"
    >
      <DialogContent sx={{ textAlign: 'center', pt: 4, pb: 2 }}>
        <Box sx={{ mb: 2 }}>
          <CheckCircleIcon sx={{ fontSize: 64, color: 'success.main' }} />
        </Box>
        <Typography id="save-success-title" variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
          Your resume has been successfully saved!
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          <strong>{fileName}.pdf</strong> has been downloaded to your computer.
        </Typography>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
        <Button variant="contained" onClick={onClose}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default SuccessModal;
