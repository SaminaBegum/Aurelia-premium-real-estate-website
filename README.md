# Aurelia Premium Real Estate Website – Frontend

## Project Overview

Aurelia is a premium real estate platform designed to showcase residential and commercial properties, real estate projects, and property-related information across India and Dubai.

The frontend provides a responsive and user-friendly experience, allowing visitors to explore properties, view project details, navigate between locations, and submit enquiries.

## Technology Stack

- React 18
- TypeScript
- Vite
- React Router DOM
- Lucide React
- CSS

## Key Features

- Premium real estate website interface.
- Separate India and Dubai property experiences.
- Residential and commercial property listings.
- Dedicated property and project detail pages.
- Property images, galleries, and media sections.
- Responsive layouts for desktop, tablet, and mobile.
- Navigation using React Router.
- Enquiry and contact forms.
- WhatsApp and email enquiry integrations.
- Authentication interface.
- Interactive homepage sections and hero media.

## Project Structure

```text
aurelia-frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── data/
│   ├── services/
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

*Note: The folder structure above represents the main application areas. Refer to the actual source tree for the complete structure.*

## Installation

Make sure Node.js and npm are installed.

Clone the repository and switch to the frontend branch:

```bash
git clone -b aurelia-frontend-clean https://github.com/SaminaBegum/Aurelia-premium-real-estate-website.git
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

Vite will provide a local development URL in the terminal.

## Production Build

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

The production build is generated in the `dist/` directory.

## TypeScript Build Check

```bash
npm run build:check
```

## Testing

```bash
npm run test
```

## Deployment

The frontend is deployed on Netlify.

Live Website: https://aurelia-project.netlify.app/

## Development Notes

- Keep India and Dubai content separate wherever location-specific information is required.
- Use authentic property and project information.
- Maintain image quality and avoid duplicate or watermarked images.
- Test navigation, enquiry forms, and responsive layouts before deployment.
- Keep frontend environment configuration separate from backend configuration.

## Repository

GitHub: https://github.com/SaminaBegum/Aurelia-premium-real-estate-website

Branch: `aurelia-frontend-clean`
