# Joy UI Starter — Agent Instructions

This is a Joy UI starter project. Follow these rules when building in this codebase.

## Tech Stack

- **UI Library**: Joy UI (`@mui/joy`) — always use Joy UI components
- **Routing**: React Router DOM v6
- **Build**: Vite + TypeScript
- **Styling**: Joy UI `sx` prop and theme tokens

## Rules

### Components

- **Always use Joy UI components** — never use raw HTML elements (`<div>`, `<button>`, `<input>`, etc.) when a Joy UI component exists. Use `Box` instead of `<div>`, `Button` instead of `<button>`, `Typography` instead of `<p>`/`<h1>`/`<span>`, `Input` instead of `<input>`, etc.
- Import components individually: `import Button from '@mui/joy/Button'` (not `import { Button } from '@mui/joy'`)
- Use `@mui/icons-material` for icons

### Styling

- **Use the `sx` prop** for all styling. Do not create CSS files, CSS modules, or use inline `style` props.
- **Never hardcode colors** — always reference theme tokens via the `sx` prop (e.g. `color: 'primary.500'`, `bgcolor: 'background.surface'`).
- Use Joy UI's built-in **variants** (`solid`, `soft`, `outlined`, `plain`) and **color** props instead of custom background/border styling where possible.
- Use Joy UI spacing via `sx` (e.g. `p: 2`, `mx: 'auto'`, `gap: 1`).

### Theme

- The theme lives in `src/themes/theme.ts` and uses `extendTheme` from Joy UI.
- Do not modify theme tokens unless explicitly asked to.
- The theme provides light and dark color schemes — use `useColorScheme` from `@mui/joy/styles` if you need to access or toggle the mode.

### Layout & Routing

- Add new pages in `src/pages/` and register routes in `src/App.tsx`.
- Shared layout (nav, footer) lives in `src/components/Layout.tsx`.
- Use React Router's `useNavigate` for navigation, not `<a>` tags.

### Patterns

- Use `Stack` for flex layouts with consistent spacing.
- Use `Grid` for responsive grid layouts.
- Use `Card` + `CardContent` for content containers.
- Use `FormControl` + `FormLabel` + `Input` + `FormHelperText` for form fields.
- Use `Sheet` as a generic surface container.

### File Organization

```
src/
├── themes/       # Theme configuration
├── components/   # Shared/reusable components
├── pages/        # Route-level page components
├── App.tsx       # Route definitions
└── main.tsx      # App entry point (theme provider, router)
```

### Reference

- View the `/showcase` route to see all available components rendered with the current theme.
- Joy UI docs: https://mui.com/joy-ui/getting-started/
