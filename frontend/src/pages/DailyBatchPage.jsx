import { useState } from 'react';
import { Button, Grid, MenuItem, Paper, Stack, TextField, Typography } from '@mui/material';
import PreviewIcon from '@mui/icons-material/Preview';
import AutoAwesomeMotionIcon from '@mui/icons-material/AutoAwesomeMotion';
import api from '../api/client';
import DailyBatchPreviewDialog from '../components/DailyBatchPreviewDialog';
import { useToast } from '../context/ToastProvider';

const printers = ['WaxJet-1', 'WaxJet-2', 'WaxJet-3'];

export default function DailyBatchPage() {
  const { showToast } = useToast();
  const [printDate, setPrintDate] = useState(new Date().toISOString().slice(0, 10));
  const [printer, setPrinter] = useState('WaxJet-1');
  const [preview, setPreview] = useState(null);
  const [busy, setBusy] = useState(false);

  async function previewBatch() {
    setBusy(true);
    try {
      const { data } = await api.post('/stl/batches/daily-preview', { print_date: printDate, printer_name: printer });
      setPreview(data);
    } catch (error) {
      showToast(error.response?.data?.message || 'Preview failed', 'error');
    } finally {
      setBusy(false);
    }
  }

  async function generateBatch() {
    setBusy(true);
    try {
      const { data } = await api.post('/stl/batches/daily-generate', { print_date: printDate, printer_name: printer });
      showToast(`Generated ${data.batch_name}`);
      setPreview(null);
    } catch (error) {
      showToast(error.response?.data?.message || 'Batch generation failed', 'error');
    } finally {
      setBusy(false);
    }
  }

  return (
    <Stack spacing={3}>
      <Stack>
        <Typography variant="h4">Daily Batch</Typography>
        <Typography color="text.secondary">Generate production batches using the 11:00 PM America/New_York cutoff.</Typography>
      </Stack>
      <Paper sx={{ p: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <TextField fullWidth type="date" label="Print Date" value={printDate} onChange={(event) => setPrintDate(event.target.value)} InputLabelProps={{ shrink: true }} />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField fullWidth select label="Printer" value={printer} onChange={(event) => setPrinter(event.target.value)}>
              {printers.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}
            </TextField>
          </Grid>
          <Grid item xs={12} md={4}>
            <Button startIcon={<PreviewIcon />} variant="outlined" onClick={previewBatch} disabled={busy} sx={{ mr: 1 }}>Preview Daily Batch</Button>
            <Button startIcon={<AutoAwesomeMotionIcon />} variant="contained" onClick={generateBatch} disabled={busy}>Generate</Button>
          </Grid>
        </Grid>
      </Paper>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6">Cutoff Rule</Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          For a print date, the batch includes Ready For Printing jobs uploaded from the previous day at 11:00 PM through the selected date at 10:59:59 PM in America/New_York.
        </Typography>
      </Paper>
      <DailyBatchPreviewDialog open={Boolean(preview)} preview={preview} onClose={() => setPreview(null)} onGenerate={generateBatch} busy={busy} />
    </Stack>
  );
}
