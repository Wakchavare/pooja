import { Box, Button, Divider, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Stack, Toolbar, Typography } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import QueueIcon from '@mui/icons-material/ViewList';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import InventoryIcon from '@mui/icons-material/Inventory';
import LogoutIcon from '@mui/icons-material/Logout';
import { Link as RouterLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const drawerWidth = 260;

const navItems = [
  ['Dashboard', '/app', DashboardIcon],
  ['STL Queue', '/app/uploads', QueueIcon],
  ['Daily Batch', '/app/daily-batch', CalendarMonthIcon],
  ['Batches', '/app/batches', InventoryIcon]
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box' }
        }}
      >
        <Toolbar>
          <Stack>
            <Typography variant="h6">STL Print Queue</Typography>
            <Typography variant="caption" color="text.secondary">WaxJet production portal</Typography>
          </Stack>
        </Toolbar>
        <Divider />
        <List>
          {navItems.map(([label, to, Icon]) => (
            <ListItemButton
              key={to}
              component={RouterLink}
              to={to}
              selected={location.pathname === to}
            >
              <ListItemIcon><Icon /></ListItemIcon>
              <ListItemText primary={label} />
            </ListItemButton>
          ))}
        </List>
        <Box sx={{ flex: 1 }} />
        <Divider />
        <Box sx={{ p: 2 }}>
          <Typography variant="body2" fontWeight={700}>{user?.full_name}</Typography>
          <Typography variant="caption" color="text.secondary">{user?.email}</Typography>
          <Button fullWidth sx={{ mt: 2 }} variant="outlined" startIcon={<LogoutIcon />} onClick={handleLogout}>
            Sign Out
          </Button>
        </Box>
      </Drawer>
      <Box component="main" sx={{ flex: 1, minWidth: 0 }}>
        <Box sx={{ px: 3, py: 2, bgcolor: 'background.paper', borderBottom: '1px solid', borderColor: 'divider' }}>
          <Typography variant="h5">Manufacturing Dashboard</Typography>
        </Box>
        <Box sx={{ p: 3 }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
