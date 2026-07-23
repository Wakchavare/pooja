import { Box, LinearProgress, Typography } from '@mui/material';

export default function UploadProgressBar({ progress }) {
  if (progress <= 0) return null;
  return (
    <Box sx={{ mt: 2 }}>
      <LinearProgress variant="determinate" value={progress} />
      <Typography variant="caption" color="text.secondary">
        Uploading {Math.round(progress)}%
      </Typography>
    </Box>
  );
}
