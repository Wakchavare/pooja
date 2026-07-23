import { useEffect, useState } from 'react';
import { Button, Grid, Paper, Stack, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DownloadIcon from '@mui/icons-material/Download';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import { Link as RouterLink, useParams } from 'react-router-dom';
import api, { batchDownloadUrl } from '../api/client';
import ImageThumbnail from '../components/ImageThumbnail';
import StlStatusChip from '../components/StlStatusChip';
import ConfirmDialog from '../components/ConfirmDialog';
import { useToast } from '../context/ToastProvider';

export default function StlBatchDetailPage() {
  const { id } = useParams();
  const { showToast } = useToast();
  const [batch, setBatch] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [busy, setBusy] = useState(false);

  async function load() {
    try {
      const { data } = await api.get(`/stl/batches/${id}`);
      setBatch(data);
    } catch (error) {
      showToast(error.response?.data?.message || 'Unable to load batch', 'error');
    }
  }

  useEffect(() => {
    load();
  }, [id]);

  async function transition(path, label) {
    setBusy(true);
    try {
      await api.post(`/stl/batches/${id}/${path}`);
      showToast(`Batch marked ${label}`);
      setConfirm(null);
      await load();
    } catch (error) {
      showToast(error.response?.data?.message || 'Batch update failed', 'error');
    } finally {
      setBusy(false);
    }
  }

  if (!batch) return <Typography>Loading batch...</Typography>;

  return (
    <Stack spacing={3}>
      <Button component={RouterLink} to="/app/batches" startIcon={<ArrowBackIcon />} sx={{ alignSelf: 'flex-start' }}>Back to Batches</Button>
      <Paper sx={{ p: 3 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={2}>
          <Stack>
            <Typography variant="h4">{batch.batch_name}</Typography>
            <StlStatusChip status={batch.batch_status} />
          </Stack>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            <Button component="a" href={batchDownloadUrl(batch.id)} variant="outlined" startIcon={<DownloadIcon />}>Download ZIP</Button>
            <Button variant="contained" startIcon={<PlayArrowIcon />} onClick={() => setConfirm(['start', 'In Printing'])}>Mark In Printing</Button>
            <Button variant="contained" color="warning" startIcon={<LocalFireDepartmentIcon />} onClick={() => setConfirm(['casting', 'In Casting'])}>Mark In Casting</Button>
            <Button variant="contained" color="success" startIcon={<CheckCircleIcon />} onClick={() => setConfirm(['complete', 'Completed'])}>Mark Completed</Button>
            <Button variant="outlined" color="error" startIcon={<CancelIcon />} onClick={() => setConfirm(['cancel', 'Cancelled'])}>Cancel Batch</Button>
          </Stack>
        </Stack>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12} md={3}><Typography variant="caption">Printer</Typography><Typography>{batch.printer_name}</Typography></Grid>
          <Grid item xs={12} md={3}><Typography variant="caption">Print Date</Typography><Typography>{batch.print_date}</Typography></Grid>
          <Grid item xs={12} md={3}><Typography variant="caption">Cutoff Start</Typography><Typography>{new Date(batch.cutoff_start).toLocaleString()}</Typography></Grid>
          <Grid item xs={12} md={3}><Typography variant="caption">Cutoff End</Typography><Typography>{new Date(batch.cutoff_end).toLocaleString()}</Typography></Grid>
          <Grid item xs={12} md={3}><Typography variant="caption">Created Date</Typography><Typography>{new Date(batch.created_at).toLocaleString()}</Typography></Grid>
          <Grid item xs={12} md={3}><Typography variant="caption">Total Jobs</Typography><Typography>{batch.total_jobs}</Typography></Grid>
          <Grid item xs={12} md={3}><Typography variant="caption">Total Files</Typography><Typography>{batch.total_files}</Typography></Grid>
        </Grid>
      </Paper>
      <Paper sx={{ p: 2 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Jobs</Typography>
        <Stack spacing={1}>
          {batch.jobs.map((job) => (
            <Stack key={job.id} direction="row" spacing={2} alignItems="center" sx={{ border: '1px solid', borderColor: 'divider', p: 1 }}>
              <ImageThumbnail jobId={job.id} imageId={job.primary_image_id} size={96} />
              <Stack sx={{ flex: 1 }}>
                <Typography fontWeight={700}>{job.upload_reference}</Typography>
                <Typography variant="body2">{job.customer_name} - {job.cad_number}</Typography>
                <Typography variant="caption" color="text.secondary">{job.metal_type} - {job.priority}</Typography>
              </Stack>
              <StlStatusChip status={job.status} />
            </Stack>
          ))}
        </Stack>
      </Paper>
      <ConfirmDialog
        open={Boolean(confirm)}
        title="Update Batch Status"
        message={confirm ? `Mark this batch as ${confirm[1]}?` : ''}
        confirmLabel="Update"
        busy={busy}
        onCancel={() => setConfirm(null)}
        onConfirm={() => transition(confirm[0], confirm[1])}
      />
    </Stack>
  );
}
