import { Chip } from '@mui/material';

const statusColor = {
  'New Upload': 'info',
  'Ready For Printing': 'success',
  'Batch Created': 'secondary',
  'In Printing': 'warning',
  'In Casting': 'primary',
  Completed: 'default',
  Archived: 'default',
  Rejected: 'error',
  Cancelled: 'error'
};

export default function StlStatusChip({ status }) {
  return (
    <Chip
      size="small"
      label={status || 'Unknown'}
      color={statusColor[status] || 'default'}
      variant={['Completed', 'Archived'].includes(status) ? 'outlined' : 'filled'}
    />
  );
}
