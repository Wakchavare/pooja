import { useEffect, useState } from 'react';
import { Button, Stack, Typography } from '@mui/material';
import AddBoxIcon from '@mui/icons-material/AddBox';
import DownloadIcon from '@mui/icons-material/Download';
import api, { getAuthToken } from '../api/client';
import StlDashboardCards from '../components/StlDashboardCards';
import StlFilters from '../components/StlFilters';
import StlJobsTable from '../components/StlJobsTable';
import StlBatchCreateDialog from '../components/StlBatchCreateDialog';
import { useToast } from '../context/ToastProvider';

const emptyFilters = {
  date_from: '',
  date_to: '',
  customer: '',
  metal: '',
  status: '',
  priority: '',
  search: ''
};

export default function StlQueueDashboard() {
  const { showToast } = useToast();
  const [stats, setStats] = useState(null);
  const [filters, setFilters] = useState(emptyFilters);
  const [appliedFilters, setAppliedFilters] = useState(emptyFilters);
  const [jobs, setJobs] = useState([]);
  const [batchOpen, setBatchOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const [dashboard, uploads] = await Promise.all([
        api.get('/stl/dashboard'),
        api.get('/stl/uploads', { params: appliedFilters })
      ]);
      setStats(dashboard.data);
      setJobs(uploads.data.rows);
    } catch (error) {
      showToast(error.response?.data?.message || 'Unable to load dashboard', 'error');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [appliedFilters]);

  function exportCsv() {
    const params = new URLSearchParams({ ...appliedFilters, token: getAuthToken() });
    window.location.href = `/api/stl/uploads/export.csv?${params.toString()}`;
  }

  return (
    <Stack spacing={3}>
      <Stack direction={{ xs: 'column', md: 'row' }} alignItems={{ md: 'center' }} justifyContent="space-between" spacing={2}>
        <Stack>
          <Typography variant="h4">STL Queue</Typography>
          <Typography color="text.secondary">Review uploads, update statuses, and prepare WaxJet print work.</Typography>
        </Stack>
        <Stack direction="row" spacing={1}>
          <Button startIcon={<AddBoxIcon />} variant="contained" onClick={() => setBatchOpen(true)}>Create Print Batch</Button>
          <Button startIcon={<DownloadIcon />} variant="outlined" onClick={exportCsv}>Export Excel</Button>
        </Stack>
      </Stack>
      <StlDashboardCards stats={stats} />
      <StlFilters
        filters={filters}
        onChange={setFilters}
        onApply={() => setAppliedFilters(filters)}
        onReset={() => {
          setFilters(emptyFilters);
          setAppliedFilters(emptyFilters);
        }}
      />
      {loading ? <Typography>Loading queue...</Typography> : <StlJobsTable jobs={jobs} onChanged={load} />}
      <StlBatchCreateDialog open={batchOpen} onClose={() => setBatchOpen(false)} onCreated={load} />
    </Stack>
  );
}
