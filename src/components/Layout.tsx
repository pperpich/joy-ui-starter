import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import Box from '@mui/joy/Box';
import Button from '@mui/joy/Button';
import Stack from '@mui/joy/Stack';
import Typography from '@mui/joy/Typography';
import IconButton from '@mui/joy/IconButton';
import { useColorScheme } from '@mui/joy/styles';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';

function ColorSchemeToggle() {
  const { mode, setMode } = useColorScheme();
  return (
    <IconButton
      variant="outlined"
      color="neutral"
      onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}
      size="sm"
    >
      {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
    </IconButton>
  );
}

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Box
        component="header"
        sx={{
          p: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Typography level="title-lg">Joy UI Starter</Typography>
        <Stack direction="row" spacing={1} alignItems="center">
          <Button
            variant={location.pathname === '/' ? 'soft' : 'plain'}
            color="neutral"
            size="sm"
            onClick={() => navigate('/')}
          >
            Home
          </Button>
          <Button
            variant={location.pathname === '/showcase' ? 'soft' : 'plain'}
            color="neutral"
            size="sm"
            onClick={() => navigate('/showcase')}
          >
            Showcase
          </Button>
          <ColorSchemeToggle />
        </Stack>
      </Box>
      <Box component="main" sx={{ flex: 1, p: 3 }}>
        <Outlet />
      </Box>
    </Box>
  );
}
