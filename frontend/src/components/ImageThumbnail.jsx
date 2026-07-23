import { Box, Typography } from '@mui/material';
import { imageUrl } from '../api/client';

export default function ImageThumbnail({ jobId, imageId, alt = 'Preview image', onClick, size = 96 }) {
  if (!imageId) {
    return (
      <Box
        sx={{
          width: size,
          height: size,
          border: '1px dashed',
          borderColor: 'divider',
          display: 'grid',
          placeItems: 'center',
          bgcolor: 'grey.50'
        }}
      >
        <Typography variant="caption" color="text.secondary" align="center">
          No Preview Image
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      component="button"
      type="button"
      onClick={onClick}
      sx={{
        width: size,
        height: size,
        p: 0,
        border: '1px solid',
        borderColor: 'divider',
        bgcolor: 'grey.50',
        cursor: onClick ? 'zoom-in' : 'default'
      }}
    >
      <Box
        component="img"
        src={imageUrl(jobId, imageId)}
        alt={alt}
        sx={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          display: 'block'
        }}
      />
    </Box>
  );
}
