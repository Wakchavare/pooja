import { Button, Grid, MenuItem, Paper, TextField } from '@mui/material';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import ClearIcon from '@mui/icons-material/Clear';

const metals = [
  '',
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
const statuses = ['', 'New Upload', 'Ready For Printing', 'Batch Created', 'In Printing', 'In Casting', 'Completed', 'Archived', 'Rejected'];
const priorities = ['', 'Normal', 'Urgent'];

export default function StlFilters({ filters, onChange, onApply, onReset }) {
  const setValue = (field, value) => onChange({ ...filters, [field]: value });

  return (
    <Paper sx={{ p: 2 }}>
      <Grid container spacing={1.5} alignItems="center">
        <Grid item xs={12} md={2}>
          <TextField fullWidth size="small" type="date" label="Date From" value={filters.date_from || ''} onChange={(event) => setValue('date_from', event.target.value)} InputLabelProps={{ shrink: true }} />
        </Grid>
        <Grid item xs={12} md={2}>
          <TextField fullWidth size="small" type="date" label="Date To" value={filters.date_to || ''} onChange={(event) => setValue('date_to', event.target.value)} InputLabelProps={{ shrink: true }} />
        </Grid>
        <Grid item xs={12} md={2}>
          <TextField fullWidth size="small" label="Customer" value={filters.customer || ''} onChange={(event) => setValue('customer', event.target.value)} />
        </Grid>
        <Grid item xs={12} md={2}>
          <TextField fullWidth select size="small" label="Metal" value={filters.metal || ''} onChange={(event) => setValue('metal', event.target.value)}>
            {metals.map((metal) => <MenuItem key={metal || 'all'} value={metal}>{metal || 'All'}</MenuItem>)}
          </TextField>
        </Grid>
        <Grid item xs={12} md={2}>
          <TextField fullWidth select size="small" label="Status" value={filters.status || ''} onChange={(event) => setValue('status', event.target.value)}>
            {statuses.map((status) => <MenuItem key={status || 'all'} value={status}>{status || 'All'}</MenuItem>)}
          </TextField>
        </Grid>
        <Grid item xs={12} md={2}>
          <TextField fullWidth select size="small" label="Priority" value={filters.priority || ''} onChange={(event) => setValue('priority', event.target.value)}>
            {priorities.map((priority) => <MenuItem key={priority || 'all'} value={priority}>{priority || 'All'}</MenuItem>)}
          </TextField>
        </Grid>
        <Grid item xs={12} md={8}>
          <TextField fullWidth size="small" label="Search" value={filters.search || ''} onChange={(event) => setValue('search', event.target.value)} />
        </Grid>
        <Grid item xs={12} md={4}>
          <Button startIcon={<FilterAltIcon />} variant="contained" onClick={onApply} sx={{ mr: 1 }}>
            Apply
          </Button>
          <Button startIcon={<ClearIcon />} variant="outlined" onClick={onReset}>
            Reset
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
}
