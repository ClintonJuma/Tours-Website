# Zabs Explorers — Full-stack tour enquiry website

A React and Vite website for the Zabs Explorers travel concept. The frontend presents tour experiences and sends visitor enquiries to a serverless API backed by Neon PostgreSQL.

## Features

- Responsive home, Explore, Gallery, About and Enquiry pages.
- Tour catalogue read from PostgreSQL, with category filters.
- Tour-specific enquiry form with preferred date, traveller count and message.
- Server-side validation and parameterised SQL inserts.
- Unique enquiry reference returned after successful submission.
- Database health endpoint at `/api/health`.
- Vercel serverless functions under `api/`.

## Technology

React, Vite, React Router, Bootstrap, Vercel Functions, Node.js and Neon PostgreSQL.

## Local development

1. Install Node.js 20 or later.
2. Run `npm install`.
3. Configure `DATABASE_URL` in a local `.env.local` file using a Neon connection string. Never commit this file.
4. Run the database SQL in `database/schema.sql` against the target Neon database.
5. Run `npm run dev` for the frontend. For local serverless API testing, use the Vercel CLI with `vercel dev`.

## Deployment on Vercel

Import this repository into Vercel and select the `fullstack-vercel` branch. The repository includes `vercel.json`; the build command is `npm install && npm run build` and the output directory is `dist`.

Set the following environment variable in the Vercel project settings for Production, Preview and Development as appropriate:

- `DATABASE_URL`: Neon PostgreSQL connection string for the `zabs_explorers` database. Keep it secret and never place it in GitHub source code.
- `ADMIN_TOKEN`: a long, randomly generated secret used to protect the private `/admin` enquiry dashboard. Keep it secret and never place it in GitHub source code.

After deployment, verify `/api/health`, `/api/tours`, and submit a test enquiry. Do not use the form for real customer enquiries until the production deployment and database connection have been verified.

## Database

The schema is in `database/schema.sql`. It creates a public tour catalogue and a private enquiry table. The API does not expose enquiry records publicly. An authenticated staff/admin interface, email notifications, payment processing, and booking confirmation are not implemented.

## Operational and content notes

Tour titles, sample itinerary descriptions and KES prices are demonstration content and must be reviewed by the business owner before being advertised as real offers. The enquiry workflow stores requests; it does not confirm availability or accept payments. Configure an actual business contact channel and privacy/retention policy before production use.
