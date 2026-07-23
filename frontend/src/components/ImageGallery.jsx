import { Box, Button, Stack, Typography } from '@mui/material';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import { useState } from 'react';
import { imageUrl } from '../api/client';
import ImageLightbox from './ImageLightbox';

export default function ImageGallery({ job }) {
  const images = job?.images || [];
  const [index, setIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const image = images[index];

  if (!images.length) {
    return (
      <Box sx={{ minHeight: 500, border: '1px dashed', borderColor: 'divider', display: 'grid', placeItems: 'center' }}>
        <Typography color="text.secondary">No Preview Image</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Box
        sx={{
          minHeight: 500,
          bgcolor: 'grey.50',
          border: '1px solid',
          borderColor: 'divider',
          display: 'grid',
          placeItems: 'center'
        }}
      >
        <Box
          component="img"
          src={imageUrl(job.id, image.id)}
          alt={image.original_filename}
          sx={{ width: '100%', maxWidth: 760, minWidth: { md: 500 }, maxHeight: 560, objectFit: 'contain' }}
        />
      </Box>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mt: 1 }}>
        <Button
          startIcon={<NavigateBeforeIcon />}
          disabled={index === 0}
          onClick={() => setIndex((value) => Math.max(0, value - 1))}
        >
          Previous
        </Button>
        <Button startIcon={<ZoomInIcon />} onClick={() => setLightboxOpen(true)}>
          Open Preview
        </Button>
        <Button
          endIcon={<NavigateNextIcon />}
          disabled={index >= images.length - 1}
          onClick={() => setIndex((value) => Math.min(images.length - 1, value + 1))}
        >
          Next
        </Button>
      </Stack>
      <Stack direction="row" spacing={1} sx={{ mt: 1, overflowX: 'auto' }}>
        {images.map((item, itemIndex) => (
          <Box
            key={item.id}
            component="button"
            type="button"
            onClick={() => setIndex(itemIndex)}
            sx={{
              width: 72,
              height: 72,
              p: 0,
              flex: '0 0 auto',
              border: '2px solid',
              borderColor: itemIndex === index ? 'primary.main' : 'divider',
              bgcolor: 'grey.50',
              cursor: 'pointer'
            }}
          >
            <img src={imageUrl(job.id, item.id)} alt={item.original_filename} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </Box>
        ))}
      </Stack>
      <ImageLightbox open={lightboxOpen} onClose={() => setLightboxOpen(false)} jobId={job.id} image={image} />
    </Box>
  );
}
