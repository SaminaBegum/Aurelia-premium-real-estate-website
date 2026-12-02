# Aurelia Premium Real Estate – Admin Dashboard

## Project Overview

The Aurelia Admin Dashboard is the administrative interface for managing and monitoring the Aurelia Premium Real Estate platform.

It provides an organized dashboard interface for administrative operations and helps administrators manage website-related information through a centralized panel.

## Technology Stack

- React 18
- TypeScript
- Vite
- React Router DOM
- Tailwind CSS
- Recharts
- Lucide React
- PostCSS
- Autoprefixer

## Key Dependencies

| Package | Purpose |
|---|---|
| React | User interface development |
| TypeScript | Type-safe application development |
| Vite | Development server and build tooling |
| React Router DOM | Application navigation |
| Tailwind CSS | Utility-first styling |
| Recharts | Charts and data visualization |
| Lucide React | Interface icons |
| PostCSS | CSS processing |
| Autoprefixer | CSS browser compatibility |

## Project Structure

```text
aurelia-admin/
├── public/
├── src/
├── index.html
├── dashboard_content.js
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── netlify.toml
└── README.md
```

## Prerequisites

Install the following:

- Node.js
- npm
- Git

## Installation

Clone the repository using the admin branch:

```bash
git clone -b aurelia-admin-clean https://github.com/SaminaBegum/Aurelia-premium-real-estate-website.git
cd Aurelia-premium-real-estate-website
```

Install dependencies:

```bash
npm install
```

## Run the Development Server

```bash
npm run dev
```

Vite will display the local development URL in the terminal.

## Production Build

```bash
npm run build
```

The production-ready files are generated inside the `dist/` directory.

## Preview Production Build

```bash
npm run preview
```

## Admin Dashboard Technology

The dashboard uses:

- React components for the interface.
- TypeScript for application development.
- React Router for navigation.
- Tailwind CSS for styling.
- Recharts for dashboard visualizations.
- Lucide React for icons.

## Deployment

The project includes a `netlify.toml` configuration file for Netlify deployment.

Production deployment should use the admin branch and the configured build settings.

## Development Guidelines

- Maintain a consistent dashboard design.
- Keep components reusable and organized.
- Use TypeScript for type safety.
- Ensure responsive layouts.
- Test the production build before deployment.
- Keep administrative functionality aligned with the backend API.

## Repository

GitHub: https://github.com/SaminaBegum/Aurelia-premium-real-estate-website

Branch: `aurelia-admin-clean`
