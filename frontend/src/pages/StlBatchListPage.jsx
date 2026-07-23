import { useEffect, useState } from 'react';
import { Button, Paper, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DownloadIcon from '@mui/icons-material/Download';
import { Link as RouterLink } from 'react-router-dom';
import api, { batchDownloadUrl } from '../api/client';
import StlStatusChip from '../components/StlStatusChip';
import { useToast } from '../context/ToastProvider';

export default function StlBatchListPage() {
  const { showToast } = useToast();
  const [batches, setBatches] = useState([]);

  async function load() {
    try {
      const { data } = await api.get('/stl/batches');
      setBatches(data.rows);
    } catch (error) {
      showToast(error.response?.data?.message || 'Unable to load batches', 'error');
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <Stack spacing={3}>
      <Stack>
        <Typography variant="h4">Print Batches</Typography>
        <Typography color="text.secondary">Download ZIPs and follow WaxJet production status.</Typography>
      </Stack>
      <Paper>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Batch Name</TableCell>
              <TableCell>Printer</TableCell>
              <TableCell>Print Date</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Total Jobs</TableCell>
              <TableCell>Total Files</TableCell>
              <TableCell>Created</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {batches.map((batch) => (
              <TableRow key={batch.id} hover>
                <TableCell>{batch.batch_name}</TableCell>
                <TableCell>{batch.printer_name}</TableCell>
                <TableCell>{batch.print_date}</TableCell>
                <TableCell><StlStatusChip status={batch.batch_status} /></TableCell>
                <TableCell>{batch.total_jobs}</TableCell>
                <TableCell>{batch.total_files}</TableCell>
                <TableCell>{new Date(batch.created_at).toLocaleString()}</TableCell>
                <TableCell>
                  <Button component={RouterLink} to={`/app/batches/${batch.id}`} startIcon={<VisibilityIcon />} size="small">View</Button>
                  <Button component="a" href={batchDownloadUrl(batch.id)} startIcon={<DownloadIcon />} size="small">ZIP</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {!batches.length ? <Typography sx={{ p: 3 }} color="text.secondary">No batches created yet.</Typography> : null}
      </Paper>
    </Stack>
  );
}
