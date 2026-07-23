import { Button, List, ListItem, ListItemText, Paper, Typography } from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import { fileDownloadUrl } from '../api/client';

export default function StlFileList({ job }) {
  const files = job?.files || [];
  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h6">Files</Typography>
      <List dense>
        {files.map((file) => (
          <ListItem
            key={file.id}
            secondaryAction={
              <Button
                component="a"
                href={fileDownloadUrl(job.id, file.id)}
                startIcon={<DownloadIcon />}
                variant="outlined"
                size="small"
              >
                Download
              </Button>
            }
          >
            <ListItemText
              primary={file.original_filename}
              secondary={`${file.file_type?.toUpperCase() || 'FILE'} - ${(Number(file.file_size) / 1024 / 1024).toFixed(2)} MB`}
            />
          </ListItem>
        ))}
      </List>
      {!files.length ? <Typography color="text.secondary">No files available.</Typography> : null}
    </Paper>
  );
}
