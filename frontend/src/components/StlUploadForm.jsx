import { useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Grid,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import api from '../api/client';
import ImageUploadBox from './ImageUploadBox';
import FileUploadBox from './FileUploadBox';
import UploadProgressBar from './UploadProgressBar';

const metals = [
  '10KT Yellow',
  '10KT White',
  '10KT Rose',
  '14KT Yellow',
  '14KT White',
  '14KT Rose',
  '18KT Yellow',
  '18KT White',
  '18KT Rose',
  '22KT Yellow',
  '22KT White',
  '22KT Rose',
  'Platinum',
  'Silver'
];
const priorities = ['Normal', 'Urgent'];

const initialForm = {
  customer_name: '',
  customer_email: '',
  customer_company: '',
  cad_number: '',
  metal_type: '',
  priority: 'Normal',
  due_date: '',
  notes: ''
};

export default function StlUploadForm({ onSuccess }) {
  const [form, setForm] = useState(initialForm);
  const [previewImages, setPreviewImages] = useState([]);
  const [cadFiles, setCadFiles] = useState([]);
  const [progress, setProgress] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  const totalCadMb = useMemo(() => cadFiles.reduce((sum, file) => sum + file.size, 0) / 1024 / 1024, [cadFiles]);

  function setValue(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function validateClient() {
    const errors = {};
    if (!form.customer_name.trim()) errors.customer_name = 'Customer Name is required';
    if (!form.customer_email.trim()) errors.customer_email = 'Customer Email is required';
    if (!form.cad_number.trim()) errors.cad_number = 'CAD Number is required';
    if (!form.metal_type) errors.metal_type = 'Metal Type is required';
    if (!form.priority) errors.priority = 'Priority is required';
    if (!previewImages.length) errors.previewImages = 'At least one preview image is required';
    if (previewImages.length > 10) errors.previewImages = 'Up to 10 preview images are allowed';
    if (!cadFiles.length) errors.cadFiles = 'At least one CAD/print file is required';
    if (totalCadMb > 2048) errors.cadFiles = 'Total CAD/print files must be 2GB or less';
    return errors;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    const errors = validateClient();
    setFieldErrors(errors);
    if (Object.keys(errors).length) return;

    const data = new FormData();
    Object.entries(form).forEach(([key, value]) => data.append(key, value));
    previewImages.forEach((file) => data.append('previewImages', file));
    cadFiles.forEach((file) => data.append('cadFiles', file));

    setSubmitting(true);
    setProgress(1);
    try {
      const response = await api.post('/stl/uploads', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (eventProgress) => {
          if (eventProgress.total) {
            setProgress((eventProgress.loaded / eventProgress.total) * 100);
          }
        }
      });
      setForm(initialForm);
      setPreviewImages([]);
      setCadFiles([]);
      setProgress(0);
      onSuccess(response.data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Upload failed');
      setFieldErrors(requestError.response?.data?.details || {});
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Paper component="form" onSubmit={handleSubmit} sx={{ p: { xs: 2, md: 3 } }}>
      <Stack spacing={3}>
        <Box>
          <Typography variant="h4">STL Print Upload</Typography>
          <Typography color="text.secondary">
            Submit preview images and CAD/print files for WaxJet production review.
          </Typography>
        </Box>
        {error ? <Alert severity="error">{error}</Alert> : null}
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <TextField fullWidth required label="Customer Name" value={form.customer_name} onChange={(event) => setValue('customer_name', event.target.value)} error={Boolean(fieldErrors.customer_name)} helperText={fieldErrors.customer_name} />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField fullWidth required type="email" label="Customer Email" value={form.customer_email} onChange={(event) => setValue('customer_email', event.target.value)} error={Boolean(fieldErrors.customer_email)} helperText={fieldErrors.customer_email} />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField fullWidth label="Customer Company" value={form.customer_company} onChange={(event) => setValue('customer_company', event.target.value)} />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField fullWidth required label="CAD Number" value={form.cad_number} onChange={(event) => setValue('cad_number', event.target.value)} error={Boolean(fieldErrors.cad_number)} helperText={fieldErrors.cad_number} />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField select fullWidth required label="Metal Type" value={form.metal_type} onChange={(event) => setValue('metal_type', event.target.value)} error={Boolean(fieldErrors.metal_type)} helperText={fieldErrors.metal_type}>
              {metals.map((metal) => <MenuItem key={metal} value={metal}>{metal}</MenuItem>)}
            </TextField>
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField select fullWidth required label="Priority" value={form.priority} onChange={(event) => setValue('priority', event.target.value)} error={Boolean(fieldErrors.priority)} helperText={fieldErrors.priority}>
              {priorities.map((priority) => <MenuItem key={priority} value={priority}>{priority}</MenuItem>)}
            </TextField>
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField fullWidth type="date" label="Due Date" value={form.due_date} onChange={(event) => setValue('due_date', event.target.value)} InputLabelProps={{ shrink: true }} />
          </Grid>
          <Grid item xs={12}>
            <TextField fullWidth multiline minRows={3} label="Notes" value={form.notes} onChange={(event) => setValue('notes', event.target.value)} />
          </Grid>
          <Grid item xs={12} md={6}>
            <ImageUploadBox files={previewImages} onChange={setPreviewImages} error={fieldErrors.previewImages} />
          </Grid>
          <Grid item xs={12} md={6}>
            <FileUploadBox files={cadFiles} onChange={setCadFiles} error={fieldErrors.cadFiles} />
          </Grid>
        </Grid>
        <UploadProgressBar progress={progress} />
        <Box>
          <Button type="submit" variant="contained" size="large" startIcon={<CloudUploadIcon />} disabled={submitting}>
            {submitting ? 'Uploading' : 'Submit Upload'}
          </Button>
        </Box>
      </Stack>
    </Paper>
  );
}
