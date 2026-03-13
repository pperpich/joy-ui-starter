import { useNavigate } from 'react-router-dom';
import Box from '@mui/joy/Box';
import Typography from '@mui/joy/Typography';
import Button from '@mui/joy/Button';
import Card from '@mui/joy/Card';
import CardContent from '@mui/joy/CardContent';
import Stack from '@mui/joy/Stack';

export default function Home() {
  const navigate = useNavigate();

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto' }}>
      <Typography level="h1" sx={{ mb: 1 }}>
        Joy UI Starter
      </Typography>
      <Typography level="body-lg" sx={{ mb: 4, color: 'text.secondary' }}>
        A starter project for building apps with Joy UI. Replace the theme in{' '}
        <Typography component="code" variant="soft" color="neutral">
          src/themes/theme.ts
        </Typography>{' '}
        with your own design tokens and start building.
      </Typography>

      <Stack spacing={2}>
        <Card variant="outlined">
          <CardContent>
            <Typography level="title-md">Component Showcase</Typography>
            <Typography level="body-sm" sx={{ mb: 2 }}>
              Browse the commonly used Joy UI components rendered with your
              current theme to verify tokens are working correctly.
            </Typography>
            <Button size="sm" onClick={() => navigate('/showcase')}>
              View Showcase
            </Button>
          </CardContent>
        </Card>

        <Card variant="outlined">
          <CardContent>
            <Typography level="title-md">Getting Started</Typography>
            <Typography level="body-sm" component="div">
              <ol style={{ margin: 0, paddingLeft: 20 }}>
                <li>
                  Export your design tokens from Figma (e.g. via Tokens Studio)
                </li>
                <li>
                  Replace the palette values in{' '}
                  <code>src/themes/theme.ts</code>
                </li>
                <li>Check the Showcase page to verify your theme</li>
                <li>Start building your app by adding routes and pages</li>
              </ol>
            </Typography>
          </CardContent>
        </Card>

        <Card variant="outlined">
          <CardContent>
            <Typography level="title-md">Project Structure</Typography>
            <Typography
              level="body-sm"
              component="pre"
              sx={{
                fontFamily: 'monospace',
                bgcolor: 'background.surface',
                p: 1.5,
                borderRadius: 'sm',
                overflow: 'auto',
              }}
            >
              {`src/
├── themes/theme.ts    # Your design tokens
├── components/        # Shared components
├── pages/             # Route pages
├── App.tsx            # Router setup
└── main.tsx           # Entry point`}
            </Typography>
          </CardContent>
        </Card>
      </Stack>
    </Box>
  );
}
