import { useState } from 'react';
import Box from '@mui/joy/Box';
import Typography from '@mui/joy/Typography';
import Button from '@mui/joy/Button';
import IconButton from '@mui/joy/IconButton';
import Card from '@mui/joy/Card';
import CardContent from '@mui/joy/CardContent';
import Stack from '@mui/joy/Stack';
import Grid from '@mui/joy/Grid';
import Input from '@mui/joy/Input';
import FormControl from '@mui/joy/FormControl';
import FormLabel from '@mui/joy/FormLabel';
import FormHelperText from '@mui/joy/FormHelperText';
import Select from '@mui/joy/Select';
import Option from '@mui/joy/Option';
import Checkbox from '@mui/joy/Checkbox';
import Chip from '@mui/joy/Chip';
import Divider from '@mui/joy/Divider';
import CircularProgress from '@mui/joy/CircularProgress';
import Tooltip from '@mui/joy/Tooltip';
import Sheet from '@mui/joy/Sheet';
import Alert from '@mui/joy/Alert';
import Modal from '@mui/joy/Modal';
import ModalDialog from '@mui/joy/ModalDialog';
import ModalClose from '@mui/joy/ModalClose';
import Tabs from '@mui/joy/Tabs';
import TabList from '@mui/joy/TabList';
import Tab from '@mui/joy/Tab';
import TabPanel from '@mui/joy/TabPanel';
import Slider from '@mui/joy/Slider';
import LinearProgress from '@mui/joy/LinearProgress';
import Textarea from '@mui/joy/Textarea';
import Switch from '@mui/joy/Switch';
import Avatar from '@mui/joy/Avatar';
import SearchIcon from '@mui/icons-material/Search';
import SettingsIcon from '@mui/icons-material/Settings';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningIcon from '@mui/icons-material/Warning';
import InfoIcon from '@mui/icons-material/Info';
import PersonIcon from '@mui/icons-material/Person';

type Color = 'primary' | 'neutral' | 'danger' | 'success' | 'warning';

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography level="h3" sx={{ mb: 0.5 }}>
        {title}
      </Typography>
      {description && (
        <Typography level="body-sm" sx={{ mb: 2, color: 'text.tertiary' }}>
          {description}
        </Typography>
      )}
      {!description && <Box sx={{ mb: 2 }} />}
      {children}
    </Box>
  );
}

function TokenNote({ children }: { children: React.ReactNode }) {
  return (
    <Typography
      level="body-xs"
      sx={{
        color: 'text.tertiary',
        fontFamily: 'monospace',
        mt: 0.5,
      }}
    >
      {children}
    </Typography>
  );
}

const shadeRoles: Record<number, string> = {
  50: 'Lightest tint',
  100: 'Soft variant background',
  200: 'Outlined hover bg / Soft hover bg',
  300: 'Outlined border / Soft active bg',
  400: 'Transitional mid-tone',
  500: 'Solid variant background (main brand color)',
  600: 'Solid hover background',
  700: 'Solid active background',
  800: 'Text on soft variants',
  900: 'Darkest shade',
};

export default function Showcase() {
  const [modalOpen, setModalOpen] = useState(false);
  const [sliderValue, setSliderValue] = useState(40);

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto' }}>
      <Typography level="h1" sx={{ mb: 1 }}>
        Component Showcase
      </Typography>
      <Typography level="body-lg" sx={{ mb: 1, color: 'text.secondary' }}>
        Common Joy UI components rendered with the current theme.
      </Typography>
      <Sheet variant="soft" color="neutral" sx={{ p: 2, borderRadius: 'sm', mb: 4 }}>
        <Typography level="title-sm" sx={{ mb: 0.5 }}>
          How to read this page
        </Typography>
        <Typography level="body-sm">
          Each component shows which <strong>theme tokens</strong> control its
          appearance. Joy UI has four visual variants — <strong>solid</strong>,{' '}
          <strong>soft</strong>, <strong>outlined</strong>, and{' '}
          <strong>plain</strong> — and each pulls from different parts of
          your color scale (50–900). If a component looks wrong after
          changing your theme, the token annotations below tell you exactly
          which value to adjust.
        </Typography>
      </Sheet>

      {/* Typography */}
      <Section
        title="Typography"
        description="Uses fontFamily.display for headings and fontFamily.body for body text. Text color comes from palette.text.primary/secondary/tertiary."
      >
        <Stack spacing={1}>
          <Box>
            <Typography level="h1">Heading 1</Typography>
            <TokenNote>fontFamily.display, fontSize.xl4</TokenNote>
          </Box>
          <Box>
            <Typography level="h2">Heading 2</Typography>
            <TokenNote>fontFamily.display, fontSize.xl3</TokenNote>
          </Box>
          <Box>
            <Typography level="h3">Heading 3</Typography>
            <TokenNote>fontFamily.display, fontSize.xl2</TokenNote>
          </Box>
          <Box>
            <Typography level="h4">Heading 4</Typography>
            <TokenNote>fontFamily.display, fontSize.xl</TokenNote>
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box>
            <Typography level="title-lg">Title Large</Typography>
            <TokenNote>fontFamily.body, fontWeight.lg</TokenNote>
          </Box>
          <Box>
            <Typography level="title-md">Title Medium</Typography>
            <TokenNote>fontFamily.body, fontWeight.lg</TokenNote>
          </Box>
          <Box>
            <Typography level="title-sm">Title Small</Typography>
            <TokenNote>fontFamily.body, fontWeight.lg</TokenNote>
          </Box>
          <Divider sx={{ my: 1 }} />
          <Box>
            <Typography level="body-lg">Body Large</Typography>
            <TokenNote>fontFamily.body, fontSize.md</TokenNote>
          </Box>
          <Box>
            <Typography level="body-md">Body Medium</Typography>
            <TokenNote>fontFamily.body, fontSize.sm</TokenNote>
          </Box>
          <Box>
            <Typography level="body-sm">Body Small</Typography>
            <TokenNote>fontFamily.body, fontSize.xs</TokenNote>
          </Box>
          <Box>
            <Typography level="body-xs">Body Extra Small</Typography>
            <TokenNote>fontFamily.body, fontSize.xs2</TokenNote>
          </Box>
        </Stack>
      </Section>

      <Divider sx={{ my: 4 }} />

      {/* Buttons */}
      <Section
        title="Buttons"
        description="Each variant pulls from different token slots in your color palette. Understanding this mapping is key to getting your theme right."
      >
        <Stack spacing={3}>
          <Box>
            <Typography level="title-sm" sx={{ mb: 1 }}>
              Solid — the primary action style
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              <Button variant="solid">Solid Button</Button>
            </Stack>
            <TokenNote>
              bg: primary.500 (solidBg) | hover: primary.600 (solidHoverBg) |
              active: primary.700 (solidActiveBg) | text: solidColor
            </TokenNote>
          </Box>

          <Box>
            <Typography level="title-sm" sx={{ mb: 1 }}>
              Soft — subtle, lower emphasis
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              <Button variant="soft">Soft Button</Button>
            </Stack>
            <TokenNote>
              bg: primary.100 (softBg) | hover: primary.200 (softHoverBg) |
              active: primary.300 (softActiveBg) | text: primary.700
              (softColor)
            </TokenNote>
          </Box>

          <Box>
            <Typography level="title-sm" sx={{ mb: 1 }}>
              Outlined — bordered, no fill
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              <Button variant="outlined">Outlined Button</Button>
            </Stack>
            <TokenNote>
              border: primary.300 (outlinedBorder) | hover bg: primary.100
              (outlinedHoverBg) | active bg: primary.200 (outlinedActiveBg) |
              text: outlinedColor
            </TokenNote>
          </Box>

          <Box>
            <Typography level="title-sm" sx={{ mb: 1 }}>
              Plain — text only, minimal chrome
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              <Button variant="plain">Plain Button</Button>
            </Stack>
            <TokenNote>
              hover bg: primary.100 (plainHoverBg) | active bg: primary.200
              (plainActiveBg) | text: plainColor
            </TokenNote>
          </Box>

          <Divider />

          <Box>
            <Typography level="title-sm" sx={{ mb: 1 }}>
              Colors — each color uses the same variant logic with its own
              palette
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {(
                ['primary', 'neutral', 'danger', 'success', 'warning'] as Color[]
              ).map((color) => (
                <Button key={color} color={color}>
                  {color}
                </Button>
              ))}
            </Stack>
            <TokenNote>
              Each uses its own 50–900 scale. e.g. danger solid bg =
              danger.500, success solid bg = success.500
            </TokenNote>
          </Box>

          <Box>
            <Typography level="title-sm" sx={{ mb: 1 }}>
              Sizes
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </Stack>
            <TokenNote>
              Sizes affect padding and fontSize, not colors
            </TokenNote>
          </Box>

          <Box>
            <Typography level="title-sm" sx={{ mb: 1 }}>
              With Icons
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center">
              <Button startDecorator={<SearchIcon />}>Search</Button>
              <Button endDecorator={<SettingsIcon />} variant="outlined">
                Settings
              </Button>
              <IconButton variant="soft" color="danger">
                <DeleteIcon />
              </IconButton>
              <IconButton variant="outlined" color="neutral">
                <SettingsIcon />
              </IconButton>
            </Stack>
            <TokenNote>
              IconButton uses the same variant/color token system as Button
            </TokenNote>
          </Box>

          <Box>
            <Typography level="title-sm" sx={{ mb: 1 }}>
              States
            </Typography>
            <Stack direction="row" spacing={1}>
              <Button disabled>Disabled</Button>
              <Button loading>Loading</Button>
            </Stack>
            <TokenNote>
              Disabled uses softDisabledBg from palette. Loading shows a
              spinner overlay.
            </TokenNote>
          </Box>
        </Stack>
      </Section>

      <Divider sx={{ my: 4 }} />

      {/* Form Controls */}
      <Section
        title="Form Controls"
        description="Inputs use the neutral palette by default. Borders come from neutral.outlinedBorder, focus ring from focusVisible, and error states switch to the danger palette."
      >
        <Grid container spacing={2}>
          <Grid xs={12} md={6}>
            <FormControl>
              <FormLabel>Text Input</FormLabel>
              <Input placeholder="Enter text..." />
              <FormHelperText>This is helper text.</FormHelperText>
            </FormControl>
            <TokenNote>
              border: neutral.outlinedBorder | focus: palette.focusVisible
            </TokenNote>
          </Grid>
          <Grid xs={12} md={6}>
            <FormControl>
              <FormLabel>Search Input</FormLabel>
              <Input
                placeholder="Search..."
                startDecorator={<SearchIcon />}
              />
            </FormControl>
          </Grid>
          <Grid xs={12} md={6}>
            <FormControl>
              <FormLabel>Select</FormLabel>
              <Select placeholder="Choose an option...">
                <Option value="1">Option 1</Option>
                <Option value="2">Option 2</Option>
                <Option value="3">Option 3</Option>
              </Select>
            </FormControl>
            <TokenNote>
              Dropdown popup uses background.popup from palette
            </TokenNote>
          </Grid>
          <Grid xs={12} md={6}>
            <FormControl error>
              <FormLabel>Error State</FormLabel>
              <Input placeholder="Invalid input" color="danger" />
              <FormHelperText>This field is required.</FormHelperText>
            </FormControl>
            <TokenNote>
              Error switches to danger palette: border = danger.outlinedBorder,
              text = danger.500
            </TokenNote>
          </Grid>
          <Grid xs={12}>
            <FormControl>
              <FormLabel>Textarea</FormLabel>
              <Textarea
                placeholder="Enter longer text..."
                minRows={2}
                maxRows={4}
              />
            </FormControl>
          </Grid>
          <Grid xs={12}>
            <Stack direction="row" spacing={3} alignItems="center">
              <Checkbox label="Checkbox" />
              <Checkbox label="Checked" defaultChecked />
              <Checkbox label="Disabled" disabled />
              <Switch />
              <Switch defaultChecked />
            </Stack>
            <TokenNote>
              Checked state uses primary.solidBg (primary.500). Switch track
              uses the same token.
            </TokenNote>
          </Grid>
          <Grid xs={12}>
            <FormControl>
              <FormLabel>Slider</FormLabel>
              <Slider
                value={sliderValue}
                onChange={(_, val) => setSliderValue(val as number)}
                valueLabelDisplay="auto"
              />
            </FormControl>
            <TokenNote>
              Track fill: primary.solidBg (primary.500) | Thumb:
              primary.solidBg
            </TokenNote>
          </Grid>
        </Grid>
      </Section>

      <Divider sx={{ my: 4 }} />

      {/* Cards */}
      <Section
        title="Cards"
        description="Cards are containers that use background and border tokens. The variant determines which surface treatment is applied."
      >
        <Grid container spacing={2}>
          <Grid xs={12} md={4}>
            <Card>
              <CardContent>
                <Typography level="title-md">Default Card</Typography>
                <Typography level="body-sm">
                  Surface background with subtle elevation.
                </Typography>
              </CardContent>
            </Card>
            <TokenNote>bg: background.surface</TokenNote>
          </Grid>
          <Grid xs={12} md={4}>
            <Card variant="outlined">
              <CardContent>
                <Typography level="title-md">Outlined Card</Typography>
                <Typography level="body-sm">
                  Border with no elevation.
                </Typography>
              </CardContent>
            </Card>
            <TokenNote>
              bg: background.surface | border: neutral.outlinedBorder
            </TokenNote>
          </Grid>
          <Grid xs={12} md={4}>
            <Card variant="soft">
              <CardContent>
                <Typography level="title-md">Soft Card</Typography>
                <Typography level="body-sm">
                  Tinted background, no border.
                </Typography>
              </CardContent>
            </Card>
            <TokenNote>bg: neutral.softBg (neutral.100)</TokenNote>
          </Grid>
        </Grid>
      </Section>

      <Divider sx={{ my: 4 }} />

      {/* Chips */}
      <Section
        title="Chips"
        description="Chips follow the same variant system as buttons — solid, soft, outlined, plain — using the same token slots."
      >
        <Stack spacing={2}>
          <Box>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {(
                ['primary', 'neutral', 'danger', 'success', 'warning'] as Color[]
              ).map((color) => (
                <Chip key={color} color={color}>
                  {color}
                </Chip>
              ))}
            </Stack>
            <TokenNote>
              Default variant is &quot;soft&quot; — bg: [color].100, text:
              [color].700
            </TokenNote>
          </Box>
          <Box>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              <Chip variant="solid" color="primary">
                Solid
              </Chip>
              <Chip variant="soft" color="primary">
                Soft
              </Chip>
              <Chip variant="outlined" color="primary">
                Outlined
              </Chip>
              <Chip variant="plain" color="primary">
                Plain
              </Chip>
            </Stack>
            <TokenNote>Same token mapping as buttons for each variant</TokenNote>
          </Box>
          <Box>
            <Stack direction="row" spacing={1}>
              <Chip size="sm">Small</Chip>
              <Chip size="md">Medium</Chip>
              <Chip size="lg">Large</Chip>
            </Stack>
          </Box>
        </Stack>
      </Section>

      <Divider sx={{ my: 4 }} />

      {/* Alerts */}
      <Section
        title="Alerts"
        description="Alerts default to the soft variant — they use the soft token slots for their respective color palette."
      >
        <Stack spacing={1}>
          <Alert color="primary" startDecorator={<InfoIcon />}>
            Primary alert
          </Alert>
          <TokenNote>
            bg: primary.softBg (primary.100) | text: primary.softColor
            (primary.700) | icon inherits text color
          </TokenNote>
          <Alert color="success" startDecorator={<CheckCircleIcon />}>
            Success alert
          </Alert>
          <TokenNote>
            bg: success.100 | text: success.700
          </TokenNote>
          <Alert color="warning" startDecorator={<WarningIcon />}>
            Warning alert
          </Alert>
          <TokenNote>
            bg: warning.100 | text: warning.700
          </TokenNote>
          <Alert color="danger" startDecorator={<WarningIcon />}>
            Danger alert
          </Alert>
          <TokenNote>
            bg: danger.100 | text: danger.700
          </TokenNote>
          <Alert color="neutral">Neutral alert</Alert>
          <TokenNote>
            bg: neutral.100 | text: neutral.700
          </TokenNote>
        </Stack>
      </Section>

      <Divider sx={{ my: 4 }} />

      {/* Tabs */}
      <Section
        title="Tabs"
        description="Tab selection indicator uses primary.plainColor. The active tab background uses primary.plainHoverBg on hover."
      >
        <Tabs defaultValue={0}>
          <TabList>
            <Tab>First Tab</Tab>
            <Tab>Second Tab</Tab>
            <Tab>Third Tab</Tab>
          </TabList>
          <TabPanel value={0}>
            <Typography>Content for the first tab.</Typography>
          </TabPanel>
          <TabPanel value={1}>
            <Typography>Content for the second tab.</Typography>
          </TabPanel>
          <TabPanel value={2}>
            <Typography>Content for the third tab.</Typography>
          </TabPanel>
        </Tabs>
        <TokenNote>
          Selected indicator: primary.500 | Tab hover: neutral.plainHoverBg
        </TokenNote>
      </Section>

      <Divider sx={{ my: 4 }} />

      {/* Avatars */}
      <Section
        title="Avatars"
        description="Avatars default to the soft variant, pulling from the same soft token slots."
      >
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar size="sm">S</Avatar>
          <Avatar size="md">M</Avatar>
          <Avatar size="lg">L</Avatar>
          <Avatar color="primary">
            <PersonIcon />
          </Avatar>
          <Avatar color="success">AB</Avatar>
          <Avatar color="danger">CD</Avatar>
        </Stack>
        <TokenNote>
          bg: [color].softBg ([color].100) | text: [color].softColor
          ([color].700)
        </TokenNote>
      </Section>

      <Divider sx={{ my: 4 }} />

      {/* Loading & Progress */}
      <Section
        title="Loading & Progress"
        description="Progress indicators use the primary palette by default."
      >
        <Stack spacing={2}>
          <Stack direction="row" spacing={2} alignItems="center">
            <CircularProgress size="sm" />
            <CircularProgress size="md" />
            <CircularProgress size="lg" />
            <CircularProgress determinate value={75} />
          </Stack>
          <LinearProgress />
          <LinearProgress determinate value={60} />
        </Stack>
        <TokenNote>
          Track: primary.softBg (primary.100) | Fill/spinner: primary.solidBg
          (primary.500)
        </TokenNote>
      </Section>

      <Divider sx={{ my: 4 }} />

      {/* Tooltips */}
      <Section
        title="Tooltips"
        description="Tooltips use the solid variant of the neutral palette by default."
      >
        <Stack direction="row" spacing={2}>
          <Tooltip title="Tooltip text" placement="top">
            <Button variant="outlined">Hover me (top)</Button>
          </Tooltip>
          <Tooltip title="Tooltip text" placement="right">
            <Button variant="outlined">Hover me (right)</Button>
          </Tooltip>
          <Tooltip title="Tooltip text" placement="bottom">
            <Button variant="outlined">Hover me (bottom)</Button>
          </Tooltip>
        </Stack>
        <TokenNote>
          bg: neutral.solidBg (neutral.800) | text: neutral.solidColor
        </TokenNote>
      </Section>

      <Divider sx={{ my: 4 }} />

      {/* Sheet */}
      <Section
        title="Sheet"
        description="Sheet is a generic surface container. Its appearance is controlled by variant and color props."
      >
        <Stack spacing={2}>
          <Sheet variant="outlined" sx={{ p: 2, borderRadius: 'sm' }}>
            <Typography>Outlined Sheet — bordered container.</Typography>
          </Sheet>
          <TokenNote>
            bg: background.surface | border: neutral.outlinedBorder
          </TokenNote>
          <Sheet variant="soft" sx={{ p: 2, borderRadius: 'sm' }}>
            <Typography>Soft Sheet — tinted background surface.</Typography>
          </Sheet>
          <TokenNote>bg: neutral.softBg (neutral.100)</TokenNote>
        </Stack>
      </Section>

      <Divider sx={{ my: 4 }} />

      {/* Modal */}
      <Section
        title="Modal"
        description="Modal backdrop uses background.backdrop. The dialog surface uses background.surface."
      >
        <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
        <TokenNote>
          Backdrop: background.backdrop | Dialog bg: background.surface
        </TokenNote>
        <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
          <ModalDialog>
            <ModalClose />
            <Typography level="h4">Modal Title</Typography>
            <Typography level="body-md">
              This is a modal dialog. It can contain any content.
            </Typography>
            <Stack direction="row" spacing={1} justifyContent="flex-end">
              <Button
                variant="plain"
                color="neutral"
                onClick={() => setModalOpen(false)}
              >
                Cancel
              </Button>
              <Button onClick={() => setModalOpen(false)}>Confirm</Button>
            </Stack>
          </ModalDialog>
        </Modal>
      </Section>

      <Divider sx={{ my: 4 }} />

      {/* Color Palette Reference */}
      <Section
        title="Theme Color Reference"
        description="Your color scales from 50 (lightest) to 900 (darkest). Each shade has a specific role in the component variant system. Hover over a swatch to see its token name and what it controls."
      >
        {(
          ['primary', 'neutral', 'success', 'danger', 'warning'] as Color[]
        ).map((color) => (
          <Box key={color} sx={{ mb: 3 }}>
            <Typography level="title-sm" sx={{ mb: 0.5 }}>
              {color}
            </Typography>
            <Stack direction="row" spacing={0}>
              {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map(
                (shade) => (
                  <Tooltip
                    key={shade}
                    title={`${color}.${shade} — ${shadeRoles[shade]}`}
                  >
                    <Box
                      sx={{
                        width: 64,
                        height: 56,
                        bgcolor: `${color}.${shade}`,
                        border: '1px solid',
                        borderColor: 'divider',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'default',
                        '&:first-of-type': {
                          borderRadius: 'sm 0 0 sm',
                        },
                        '&:last-of-type': {
                          borderRadius: '0 sm sm 0',
                        },
                      }}
                    >
                      <Typography
                        level="body-xs"
                        sx={{
                          color: shade >= 500 ? 'common.white' : 'common.black',
                          fontWeight: 'lg',
                          fontSize: '0.65rem',
                        }}
                      >
                        {shade}
                      </Typography>
                    </Box>
                  </Tooltip>
                )
              )}
            </Stack>
          </Box>
        ))}

        <Sheet variant="outlined" sx={{ p: 2, borderRadius: 'sm', mt: 2 }}>
          <Typography level="title-sm" sx={{ mb: 1 }}>
            How shades map to component variants
          </Typography>
          <Grid container spacing={1}>
            <Grid xs={12} md={6}>
              <Stack spacing={0.5}>
                <Typography level="body-sm">
                  <strong>Solid variant</strong> (buttons, chips, badges)
                </Typography>
                <Typography level="body-xs" sx={{ fontFamily: 'monospace' }}>
                  500 = background
                </Typography>
                <Typography level="body-xs" sx={{ fontFamily: 'monospace' }}>
                  600 = hover background
                </Typography>
                <Typography level="body-xs" sx={{ fontFamily: 'monospace' }}>
                  700 = active/pressed background
                </Typography>
              </Stack>
            </Grid>
            <Grid xs={12} md={6}>
              <Stack spacing={0.5}>
                <Typography level="body-sm">
                  <strong>Soft variant</strong> (alerts, tags, subtle buttons)
                </Typography>
                <Typography level="body-xs" sx={{ fontFamily: 'monospace' }}>
                  100 = background
                </Typography>
                <Typography level="body-xs" sx={{ fontFamily: 'monospace' }}>
                  200 = hover background
                </Typography>
                <Typography level="body-xs" sx={{ fontFamily: 'monospace' }}>
                  300 = active/pressed background
                </Typography>
                <Typography level="body-xs" sx={{ fontFamily: 'monospace' }}>
                  700 = text color
                </Typography>
              </Stack>
            </Grid>
            <Grid xs={12} md={6}>
              <Stack spacing={0.5}>
                <Typography level="body-sm">
                  <strong>Outlined variant</strong> (inputs, bordered buttons)
                </Typography>
                <Typography level="body-xs" sx={{ fontFamily: 'monospace' }}>
                  300 = border color
                </Typography>
                <Typography level="body-xs" sx={{ fontFamily: 'monospace' }}>
                  100 = hover background
                </Typography>
                <Typography level="body-xs" sx={{ fontFamily: 'monospace' }}>
                  200 = active/pressed background
                </Typography>
              </Stack>
            </Grid>
            <Grid xs={12} md={6}>
              <Stack spacing={0.5}>
                <Typography level="body-sm">
                  <strong>Plain variant</strong> (text links, minimal buttons)
                </Typography>
                <Typography level="body-xs" sx={{ fontFamily: 'monospace' }}>
                  100 = hover background
                </Typography>
                <Typography level="body-xs" sx={{ fontFamily: 'monospace' }}>
                  200 = active/pressed background
                </Typography>
                <Typography level="body-xs" sx={{ fontFamily: 'monospace' }}>
                  500 = text color
                </Typography>
              </Stack>
            </Grid>
          </Grid>
        </Sheet>

        <Sheet variant="soft" sx={{ p: 2, borderRadius: 'sm', mt: 2 }}>
          <Typography level="title-sm" sx={{ mb: 1 }}>
            Background & surface tokens
          </Typography>
          <Stack spacing={0.5}>
            <Typography level="body-xs" sx={{ fontFamily: 'monospace' }}>
              background.body = page background
            </Typography>
            <Typography level="body-xs" sx={{ fontFamily: 'monospace' }}>
              background.surface = card/sheet background
            </Typography>
            <Typography level="body-xs" sx={{ fontFamily: 'monospace' }}>
              background.popup = dropdown/select popup
            </Typography>
            <Typography level="body-xs" sx={{ fontFamily: 'monospace' }}>
              background.backdrop = modal overlay
            </Typography>
            <Typography level="body-xs" sx={{ fontFamily: 'monospace' }}>
              divider = borders and separators
            </Typography>
          </Stack>
        </Sheet>
      </Section>
    </Box>
  );
}
