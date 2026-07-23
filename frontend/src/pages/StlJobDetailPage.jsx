import { useEffect, useState } from 'react';
import { Box, Button, Grid, MenuItem, Paper, Stack, TextField, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SaveIcon from '@mui/icons-material/Save';
import { Link as RouterLink, useParams } from 'react-router-dom';
import api from '../api/client';
import ImageGallery from '../components/ImageGallery';
import StlStatusChip from '../components/StlStatusChip';
import StlFileList from '../components/StlFileList';
import StlStatusHistory from '../components/StlStatusHistory';
import { useToast } from '../context/ToastProvider';

const statuses = ['New Upload', 'Ready For Printing', 'Batch Created', 'In Printing', 'In Casting', 'Completed', 'Archived', 'Rejected'];

export default function StlJobDetailPage() {
  const { id } = useParams();
  const { showToast } = useToast();
  const [job, setJob] = useState(null);
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  async function load() {
    try {
      const { data } = await api.get(`/stl/uploads/${id}`);
      setJob(data);
      setStatus(data.status);
    } catch (error) {
      showToast(error.response?.data?.message || 'Unable to load job', 'error');
    }
  }

  useEffect(() => {
    load();
  }, [id]);

  async function saveStatus() {
    setBusy(true);
    try {
      await api.patch(`/stl/uploads/${id}/status`, { status });
      showToast('Status updated');
      await load();
    } catch (error) {
      showToast(error.response?.data?.message || 'Status update failed', 'error');
    } finally {
      setBusy(false);
    }
  }

  if (!job) return <Typography>Loading job...</Typography>;

  return (
    <Stack spacing={3}>
      <Button component={RouterLink} to="/app/uploads" startIcon={<ArrowBackIcon />} sx={{ alignSelf: 'flex-start' }}>Back to Queue</Button>
      <Grid container spacing={3}>
        <Grid item xs={12} lg={7}>
          <ImageGallery job={job} />
        </Grid>
        <Grid item xs={12} lg={5}>
          <Paper sx={{ p: 2 }}>
            <Stack spacing={2}>
              <Box>
                <Typography variant="h4">{job.upload_reference}</Typography>
                <StlStatusChip status={job.status} />
              </Box>
              <Grid container spacing={1.5}>
                <Grid item xs={12} md={6}><Typography variant="caption">Customer</Typography><Typography>{job.customer_name}</Typography></Grid>
                <Grid item xs={12} md={6}><Typography variant="caption">Email</Typography><Typography>{job.customer_email}</Typography></Grid>
                <Grid item xs={12} md={6}><Typography variant="caption">Company</Typography><Typography>{job.customer_company || '-'}</Typography></Grid>
                <Grid item xs={12} md={6}><Typography variant="caption">CAD Number</Typography><Typography>{job.cad_number}</Typography></Grid>
                <Grid item xs={12} md={6}><Typography variant="caption">Metal</Typography><Typography>{job.metal_type}</Typography></Grid>
                <Grid item xs={12} md={6}><Typography variant="caption">Priority</Typography><Typography>{job.priority}</Typography></Grid>
                <Grid item xs={12} md={6}><Typography variant="caption">Due Date</Typography><Typography>{job.due_date || '-'}</Typography></Grid>
                <Grid item xs={12} md={6}><Typography variant="caption">Uploaded</Typography><Typography>{new Date(job.uploaded_at).toLocaleString()}</Typography></Grid>
                <Grid item xs={12}><Typography variant="caption">Notes</Typography><Typography>{job.notes || '-'}</Typography></Grid>
              </Grid>
              <Stack direction="row" spacing={1} alignItems="center">
                <TextField select label="Current Status" value={status} onChange={(event) => setStatus(event.target.value)} sx={{ minWidth: 220 }}>
                  {statuses.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}
                </TextField>
                <Button variant="contained" startIcon={<SaveIcon />} onClick={saveStatus} disabled={busy}>Save</Button>
              </Stack>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
      <Grid container spacing={3}>
        <Grid item xs={12} lg={6}><StlFileList job={job} /></Grid>
        <Grid item xs={12} lg={6}><StlStatusHistory history={job.status_history} /></Grid>
        <Grid item xs={12}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6">Audit Actions</Typography>
            <Stack spacing={1} sx={{ mt: 1 }}>
              {(job.audit_logs || []).map((log) => (
                <Typography key={log.id} variant="body2">
                  {new Date(log.created_at).toLocaleString()} - {log.action} {log.performed_by_name ? `by ${log.performed_by_name}` : ''}
                </Typography>
              ))}
              {!job.audit_logs?.length ? <Typography color="text.secondary">No audit actions yet.</Typography> : null}
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Stack>
  );
}
