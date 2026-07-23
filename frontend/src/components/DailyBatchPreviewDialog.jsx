import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  Stack,
  Typography
} from '@mui/material';
import ImageThumbnail from './ImageThumbnail';

export default function DailyBatchPreviewDialog({ open, preview, onClose, onGenerate, busy }) {
  const jobs = preview?.jobs || [];
  return (
    <Dialog open={open} onClose={busy ? undefined : onClose} maxWidth="lg" fullWidth>
      <DialogTitle>Daily Batch Preview</DialogTitle>
      <DialogContent>
        {preview ? (
          <Stack spacing={2}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={3}><Typography variant="caption">Cutoff Start</Typography><Typography>{new Date(preview.cutoff_start).toLocaleString()}</Typography></Grid>
              <Grid item xs={12} md={3}><Typography variant="caption">Cutoff End</Typography><Typography>{new Date(preview.cutoff_end).toLocaleString()}</Typography></Grid>
              <Grid item xs={6} md={2}><Typography variant="caption">Jobs</Typography><Typography variant="h6">{preview.total_jobs}</Typography></Grid>
              <Grid item xs={6} md={2}><Typography variant="caption">CAD Files</Typography><Typography variant="h6">{preview.total_cad_files}</Typography></Grid>
              <Grid item xs={6} md={2}><Typography variant="caption">Images</Typography><Typography variant="h6">{preview.total_preview_images}</Typography></Grid>
            </Grid>
            <Grid container spacing={2}>
              <Grid item xs={12} md={4}><Typography variant="caption">Metals Included</Typography><Typography>{preview.metals_included?.join(', ') || '-'}</Typography></Grid>
              <Grid item xs={12} md={4}><Typography variant="caption">Priority Count</Typography><Typography>{JSON.stringify(preview.priority_count || {})}</Typography></Grid>
              <Grid item xs={12} md={4}><Typography variant="caption">Customer Count</Typography><Typography>{preview.customer_count}</Typography></Grid>
            </Grid>
            <Stack spacing={1}>
              {jobs.map((job) => (
                <Stack key={job.id} direction="row" spacing={2} alignItems="center" sx={{ border: '1px solid', borderColor: 'divider', p: 1 }}>
                  <ImageThumbnail jobId={job.id} imageId={job.primary_image_id} size={96} />
                  <Stack>
                    <Typography fontWeight={700}>{job.upload_reference}</Typography>
                    <Typography variant="body2">{job.customer_name} - {job.cad_number}</Typography>
                    <Typography variant="caption" color="text.secondary">{job.metal_type} - {job.priority}</Typography>
                  </Stack>
                </Stack>
              ))}
              {!jobs.length ? <Typography color="text.secondary">No jobs match this cutoff window.</Typography> : null}
            </Stack>
          </Stack>
        ) : null}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={busy}>Close</Button>
        <Button variant="contained" onClick={onGenerate} disabled={busy || !jobs.length}>Generate Daily Batch</Button>
      </DialogActions>
    </Dialog>
  );
}
