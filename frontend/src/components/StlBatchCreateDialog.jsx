import { useEffect, useState } from 'react';
import {
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Grid,
  MenuItem,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import api from '../api/client';
import ImageThumbnail from './ImageThumbnail';
import { useToast } from '../context/ToastProvider';

const printers = ['WaxJet-1', 'WaxJet-2', 'WaxJet-3'];

export default function StlBatchCreateDialog({ open, onClose, onCreated }) {
  const { showToast } = useToast();
  const [jobs, setJobs] = useState([]);
  const [selected, setSelected] = useState([]);
  const [printDate, setPrintDate] = useState(new Date().toISOString().slice(0, 10));
  const [printer, setPrinter] = useState('WaxJet-1');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!open) return;
    api.get('/stl/uploads', { params: { status: 'Ready For Printing', page_size: 100 } })
      .then(({ data }) => setJobs(data.rows))
      .catch(() => showToast('Unable to load ready jobs', 'error'));
  }, [open, showToast]);

  function toggle(jobId) {
    setSelected((current) => (
      current.includes(jobId) ? current.filter((id) => id !== jobId) : [...current, jobId]
    ));
  }

  async function createBatch() {
    if (!selected.length) {
      showToast('Select at least one job', 'error');
      return;
    }
    setBusy(true);
    try {
      await api.post('/stl/batches', {
        print_date: printDate,
        printer_name: printer,
        job_ids: selected
      });
      showToast('Print batch created');
      onCreated();
      onClose();
    } catch (error) {
      showToast(error.response?.data?.message || 'Batch creation failed', 'error');
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog open={open} onClose={busy ? undefined : onClose} maxWidth="lg" fullWidth>
      <DialogTitle>Create Print Batch</DialogTitle>
      <DialogContent>
        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid item xs={12} md={6}>
            <TextField fullWidth type="date" label="Print Date" value={printDate} onChange={(event) => setPrintDate(event.target.value)} InputLabelProps={{ shrink: true }} />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField fullWidth select label="Printer" value={printer} onChange={(event) => setPrinter(event.target.value)}>
              {printers.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}
            </TextField>
          </Grid>
        </Grid>
        <Stack spacing={1}>
          {jobs.map((job) => (
            <Stack
              key={job.id}
              direction="row"
              spacing={2}
              alignItems="center"
              sx={{ border: '1px solid', borderColor: 'divider', p: 1 }}
            >
              <FormControlLabel control={<Checkbox checked={selected.includes(job.id)} onChange={() => toggle(job.id)} />} label="" />
              <ImageThumbnail jobId={job.id} imageId={job.primary_image_id} size={96} />
              <Stack sx={{ minWidth: 0 }}>
                <Typography fontWeight={700}>{job.upload_reference}</Typography>
                <Typography variant="body2">{job.customer_name} - {job.cad_number}</Typography>
                <Typography variant="caption" color="text.secondary">{job.metal_type} - {job.priority}</Typography>
              </Stack>
            </Stack>
          ))}
          {!jobs.length ? <Typography color="text.secondary">No Ready For Printing jobs available.</Typography> : null}
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={busy}>Cancel</Button>
        <Button variant="contained" onClick={createBatch} disabled={busy}>Create Batch</Button>
      </DialogActions>
    </Dialog>
  );
}
