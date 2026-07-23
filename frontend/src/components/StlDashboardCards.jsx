import { Card, CardContent, Grid, Typography } from '@mui/material';
import InboxIcon from '@mui/icons-material/Inbox';
import PrintIcon from '@mui/icons-material/Print';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';
import StorageIcon from '@mui/icons-material/Storage';
import BlockIcon from '@mui/icons-material/Block';

const cardConfig = [
  ['New Uploads', 'new_uploads', InboxIcon],
  ['Ready For Printing', 'ready_for_printing', PrintIcon],
  ['In Printing', 'in_printing', PrintIcon],
  ['In Casting', 'in_casting', LocalFireDepartmentIcon],
  ['Completed This Week', 'completed_this_week', CheckCircleIcon],
  ['Files Deleting Soon', 'files_deleting_soon', DeleteSweepIcon],
  ['Storage Used', 'storage_used_bytes', StorageIcon],
  ['Rejected', 'rejected', BlockIcon]
];

function formatValue(key, value) {
  if (key !== 'storage_used_bytes') return value ?? 0;
  const bytes = Number(value || 0);
  if (bytes >= 1024 * 1024 * 1024) return `${(bytes / 1024 / 1024 / 1024).toFixed(2)} GB`;
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

export default function StlDashboardCards({ stats }) {
  return (
    <Grid container spacing={2}>
      {cardConfig.map(([label, key, Icon]) => (
        <Grid item xs={12} sm={6} lg={3} key={key}>
          <Card variant="outlined">
            <CardContent>
              <Icon color="primary" />
              <Typography variant="h5" sx={{ mt: 1 }}>
                {formatValue(key, stats?.[key])}
              </Typography>
              <Typography color="text.secondary">{label}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
