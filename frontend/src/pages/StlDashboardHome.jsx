import { useEffect, useState } from 'react';
import {
  Button,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import { Link as RouterLink } from 'react-router-dom';
import api from '../api/client';
import StlDashboardCards from '../components/StlDashboardCards';
import { useToast } from '../context/ToastProvider';

export default function StlDashboardHome() {
  const { showToast } = useToast();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/stl/dashboard')
      .then(({ data }) => setStats(data))
      .catch((error) => showToast(error.response?.data?.message || 'Unable to load dashboard', 'error'));
  }, [showToast]);

  return (
    <Stack spacing={3}>
      <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" spacing={2}>
        <Stack>
          <Typography variant="h4">Production Overview</Typography>
          <Typography color="text.secondary">Daily WaxJet workload, retention, and casting progress at a glance.</Typography>
        </Stack>
        <Stack direction="row" spacing={1}>
          <Button component={RouterLink} to="/stl-upload" target="_blank" variant="outlined" startIcon={<CloudUploadIcon />}>Public Upload</Button>
          <Button component={RouterLink} to="/app/daily-batch" variant="contained" startIcon={<CalendarMonthIcon />}>Daily Batch</Button>
        </Stack>
      </Stack>
      <StlDashboardCards stats={stats} />
      <Paper sx={{ p: 3 }}>
        <Stack spacing={1}>
          <Typography variant="h6">Customer STL Count By Date</Typography>
          <Typography color="text.secondary" variant="body2">
            Recent uploads grouped by New York upload date and customer.
          </Typography>
          <TableContainer sx={{ maxHeight: 420 }}>
            <Table size="small" stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell>Upload Date</TableCell>
                  <TableCell>Customer</TableCell>
                  <TableCell>Company</TableCell>
                  <TableCell align="right">STL Jobs</TableCell>
                  <TableCell align="right">CAD Files</TableCell>
                  <TableCell align="right">Urgent</TableCell>
                  <TableCell align="right">Normal</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {(stats?.customer_daily_counts || []).map((row) => (
                  <TableRow key={`${row.upload_date}-${row.customer_email}-${row.customer_name}`} hover>
                    <TableCell>{String(row.upload_date).slice(0, 10)}</TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight={700}>{row.customer_name}</Typography>
                      <Typography variant="caption" color="text.secondary">{row.customer_email}</Typography>
                    </TableCell>
                    <TableCell>{row.customer_company || '-'}</TableCell>
                    <TableCell align="right">{row.stl_jobs}</TableCell>
                    <TableCell align="right">{row.cad_files}</TableCell>
                    <TableCell align="right">{row.urgent_jobs}</TableCell>
                    <TableCell align="right">{row.normal_jobs}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          {!stats?.customer_daily_counts?.length ? (
            <Typography color="text.secondary">No customer uploads found in the last 30 days.</Typography>
          ) : null}
        </Stack>
      </Paper>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6">WaxJetPrint Integration Note</Typography>
        <Typography color="text.secondary" sx={{ mt: 1 }}>
          The portal creates organized production folders and ZIP archives for manual WaxJetPrint import. It does not create automatic .wjp files.
        </Typography>
      </Paper>
    </Stack>
  );
}
