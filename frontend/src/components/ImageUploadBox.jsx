import { Box, Button, Stack, Typography } from '@mui/material';
import ImageIcon from '@mui/icons-material/Image';

export default function ImageUploadBox({ files, onChange, error }) {
  return (
    <Box>
      <Button component="label" variant="outlined" startIcon={<ImageIcon />}>
        Select Preview Images
        <input
          className="visually-hidden-input"
          type="file"
          accept=".jpg,.jpeg,.png,.webp"
          multiple
          onChange={(event) => onChange(Array.from(event.target.files || []))}
        />
      </Button>
      <Stack spacing={0.5} sx={{ mt: 1 }}>
        {files.map((file) => (
          <Typography key={`${file.name}-${file.size}`} variant="body2">
            {file.name} - {(file.size / 1024 / 1024).toFixed(2)} MB
          </Typography>
        ))}
      </Stack>
      {error ? <Typography color="error" variant="caption">{error}</Typography> : null}
      <Typography color="text.secondary" variant="caption" display="block">
        Required. Up to 10 images, 20MB each. Recommended minimum 800x800 px.
      </Typography>
    </Box>
  );
}
