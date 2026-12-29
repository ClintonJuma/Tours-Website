# Zabs Explorers — Travel Website

A React single-page website concept for a travel and exploration brand. The interface is organised into Home, Explore, Gallery, About and Contact sections.

## Live demonstration

https://zabs-explorers.onrender.com

The website is a frontend portfolio demonstration. Destination descriptions, sample durations and prices are illustrative. There is no live booking engine, payment processing, or connected enquiry backend.

## Features

- Responsive React interface.
- Client-side navigation with React Router.
- Destination cards with category filtering.
- Gallery and company-information pages.
- Contact page that clearly identifies the enquiry workflow as not yet connected.
- Static-site routing fallback for direct links to app routes.

## Technology

React, JavaScript, Vite, React Router and Bootstrap.

## Run locally

Requirements: Node.js and npm.

```bash
git clone https://github.com/ClintonJuma/Tours-Website.git
cd Tours-Website
npm ci
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Deployment

The site is deployed as a Render static site from the `portfolio-cleanup` branch. The production build uses `npm ci && npm run build` and publishes the `dist` directory.

## Scope and limitations

This project demonstrates frontend development and responsive content presentation. Real contact details, verified tour pricing, availability, booking, payment, and customer-enquiry handling must be configured before the website is used commercially.
