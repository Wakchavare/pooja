import { List, ListItem, ListItemText, Paper, Typography } from '@mui/material';
import StlStatusChip from './StlStatusChip';

export default function StlStatusHistory({ history = [] }) {
  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant="h6">Status Timeline</Typography>
      <List dense>
        {history.map((item) => (
          <ListItem key={item.id} alignItems="flex-start">
            <ListItemText
              primary={<StlStatusChip status={item.new_status} />}
              secondary={`${new Date(item.changed_at).toLocaleString()}${item.changed_by_name ? ` by ${item.changed_by_name}` : ''}${item.notes ? ` - ${item.notes}` : ''}`}
            />
          </ListItem>
        ))}
      </List>
      {!history.length ? <Typography color="text.secondary">No status history yet.</Typography> : null}
    </Paper>
  );
}
