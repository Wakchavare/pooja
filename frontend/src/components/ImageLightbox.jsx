import { Dialog, DialogContent, IconButton, Stack, Tooltip } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import ZoomOutIcon from '@mui/icons-material/ZoomOut';
import { useState } from 'react';
import { imageUrl } from '../api/client';

export default function ImageLightbox({ open, onClose, jobId, image }) {
  const [zoom, setZoom] = useState(1);

  return (
    <Dialog open={open} onClose={onClose} fullScreen>
      <Stack direction="row" spacing={1} sx={{ position: 'fixed', top: 12, right: 12, zIndex: 2 }}>
        <Tooltip title="Zoom out">
          <IconButton color="inherit" onClick={() => setZoom((value) => Math.max(0.5, value - 0.25))}>
            <ZoomOutIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Zoom in">
          <IconButton color="inherit" onClick={() => setZoom((value) => Math.min(3, value + 0.25))}>
            <ZoomInIcon />
          </IconButton>
        </Tooltip>
        <Tooltip title="Close">
          <IconButton color="inherit" onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Tooltip>
      </Stack>
      <DialogContent
        sx={{
          bgcolor: '#111',
          display: 'grid',
          placeItems: 'center',
          overflow: 'auto'
        }}
      >
        {image ? (
          <img
            src={imageUrl(jobId, image.id)}
            alt={image.original_filename}
            style={{
              width: `${Math.round(90 * zoom)}vw`,
              maxWidth: 'none',
              maxHeight: 'none',
              objectFit: 'contain'
            }}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
