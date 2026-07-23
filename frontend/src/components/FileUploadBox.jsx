import { Box, Button, Stack, Typography } from '@mui/material';
import AttachFileIcon from '@mui/icons-material/AttachFile';

export default function FileUploadBox({ files, onChange, error }) {
  return (
    <Box>
      <Button component="label" variant="outlined" startIcon={<AttachFileIcon />}>
        Select CAD/Print Files
        <input
          className="visually-hidden-input"
          type="file"
          accept=".stl,.jcd,.3dm,.zip"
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
        Allowed: .stl, .jcd, .3dm, .zip. Max 500MB each, 2GB total.
      </Typography>
    </Box>
  );
}
