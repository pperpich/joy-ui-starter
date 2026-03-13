# Joy UI Starter

A starter project for quickly building apps with [Joy UI](https://mui.com/joy-ui/getting-started/). Designed to work great with AI coding assistants.

## Quick Start

```bash
# Clone this template
npx degit your-org/joy-ui-starter my-app
cd my-app

# Install dependencies
npm install

# Start dev server
npm run dev
```

The app runs at [http://localhost:3000](http://localhost:3000).

## Customizing the Theme

1. Export your design tokens from Figma (e.g. via [Tokens Studio](https://tokens.studio/))
2. Open `src/themes/theme.ts`
3. Replace the palette values with your exported tokens
4. Check the **Showcase** page (`/showcase`) to verify everything looks correct

The theme file uses Joy UI's `extendTheme` and supports both light and dark color schemes.

## Project Structure

```
src/
├── themes/theme.ts    # Design tokens / theme configuration
├── components/        # Shared components (Layout, etc.)
├── pages/             # Route-level pages
├── App.tsx            # Route definitions
└── main.tsx           # Entry point (theme provider, router)
```

## Adding Pages

1. Create a new file in `src/pages/`
2. Add a route in `src/App.tsx`
3. Optionally add a nav link in `src/components/Layout.tsx`

## AI Coding

This project includes a `CLAUDE.md` file with instructions for AI coding assistants. The instructions ensure that generated code uses Joy UI components, follows the theme system, and maintains consistent patterns.

## Built With

- [Vite](https://vite.dev/) — build tool
- [Joy UI](https://mui.com/joy-ui/getting-started/) — component library
- [React Router](https://reactrouter.com/) — routing
- [TypeScript](https://www.typescriptlang.org/) — type safety
