import { useState } from 'react';
import {
  Box,
  Button,
  IconButton,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DownloadIcon from '@mui/icons-material/Download';
import SaveIcon from '@mui/icons-material/Save';
import { Link as RouterLink } from 'react-router-dom';
import api from '../api/client';
import ImageThumbnail from './ImageThumbnail';
import StlStatusChip from './StlStatusChip';
import ImageLightbox from './ImageLightbox';
import { useToast } from '../context/ToastProvider';

const statuses = ['New Upload', 'Ready For Printing', 'Batch Created', 'In Printing', 'In Casting', 'Completed', 'Archived', 'Rejected'];

export default function StlJobsTable({ jobs, onChanged }) {
  const { showToast } = useToast();
  const [editing, setEditing] = useState({});
  const [busyId, setBusyId] = useState('');
  const [lightbox, setLightbox] = useState(null);

  async function saveStatus(job) {
    const status = editing[job.id] || job.status;
    setBusyId(job.id);
    try {
      await api.patch(`/stl/uploads/${job.id}/status`, { status });
      showToast('Status updated');
      onChanged();
    } catch (error) {
      showToast(error.response?.data?.message || 'Status update failed', 'error');
    } finally {
      setBusyId('');
    }
  }

  return (
    <Paper>
      <TableContainer sx={{ maxHeight: 'calc(100vh - 320px)' }}>
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow>
              <TableCell>Preview Image</TableCell>
              <TableCell>Upload Reference</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>CAD Number</TableCell>
              <TableCell>Metal</TableCell>
              <TableCell>Priority</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Files Count</TableCell>
              <TableCell>Upload Date</TableCell>
              <TableCell>Due Date</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {jobs.map((job) => (
              <TableRow hover key={job.id}>
                <TableCell>
                  <ImageThumbnail
                    jobId={job.id}
                    imageId={job.primary_image_id}
                    onClick={job.primary_image_id ? () => setLightbox({ jobId: job.id, image: { id: job.primary_image_id, original_filename: job.upload_reference } }) : undefined}
                  />
                </TableCell>
                <TableCell>
                  <Typography variant="body2" fontWeight={700}>{job.upload_reference}</Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">{job.customer_name}</Typography>
                  <Typography variant="caption" color="text.secondary">{job.customer_email}</Typography>
                </TableCell>
                <TableCell>{job.cad_number}</TableCell>
                <TableCell>{job.metal_type}</TableCell>
                <TableCell>{job.priority}</TableCell>
                <TableCell>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <StlStatusChip status={job.status} />
                    <TextField
                      select
                      size="small"
                      value={editing[job.id] || job.status}
                      onChange={(event) => setEditing((current) => ({ ...current, [job.id]: event.target.value }))}
                      sx={{ minWidth: 170 }}
                    >
                      {statuses.map((status) => <MenuItem key={status} value={status}>{status}</MenuItem>)}
                    </TextField>
                    <Tooltip title="Save status">
                      <span>
                        <IconButton onClick={() => saveStatus(job)} disabled={busyId === job.id}>
                          <SaveIcon />
                        </IconButton>
                      </span>
                    </Tooltip>
                  </Stack>
                </TableCell>
                <TableCell>{job.files_count}</TableCell>
                <TableCell>{new Date(job.uploaded_at).toLocaleString()}</TableCell>
                <TableCell>{job.due_date || '-'}</TableCell>
                <TableCell>
                  <Stack direction="row" spacing={1}>
                    <Tooltip title="View details">
                      <IconButton component={RouterLink} to={`/app/uploads/${job.id}`}>
                        <VisibilityIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Download files from detail page">
                      <IconButton component={RouterLink} to={`/app/uploads/${job.id}`}>
                        <DownloadIcon />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      {!jobs.length ? (
        <Box sx={{ p: 4, textAlign: 'center' }}>
          <Typography color="text.secondary">No STL uploads match the current filters.</Typography>
        </Box>
      ) : null}
      <ImageLightbox
        open={Boolean(lightbox)}
        onClose={() => setLightbox(null)}
        jobId={lightbox?.jobId}
        image={lightbox?.image}
      />
    </Paper>
  );
}
