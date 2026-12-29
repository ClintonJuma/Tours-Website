# Zabs Explorers

**Live website:** https://zabs-explorers-platform.onrender.com  
**GitHub repository:** https://github.com/ClintonJuma/Tours-Website

Zabs Explorers is a full-stack travel discovery and tour enquiry application focused on experiences across Kenya. Visitors can browse the experience catalogue, filter by category, search destinations and send an enquiry. Staff can securely manage enquiries and publish or hide tours through a private operations dashboard.

## Live demo

Open the deployed website: **[Zabs Explorers](https://zabs-explorers-platform.onrender.com)**

The repository is public, and the deployed application is hosted on Render. The React frontend and Node.js API are served by the same application and connect to the dedicated Neon PostgreSQL database.

## Product features

### Visitor experience
- Responsive home page, experience catalogue, gallery and company information.
- Search and category filtering for tours.
- Experience details including region, duration, indicative KES price and description.
- Enquiry form with preferred travel date, traveller count, consent and honeypot spam field.
- Unique enquiry reference returned after successful submission.
- Clear notice that an enquiry is not a confirmed reservation or payment.

### Operations dashboard
- Private token-protected staff dashboard at `/admin`.
- Enquiry overview with pending, contacted and confirmed counts.
- Enquiry history with customer contact details and requested experience.
- Update enquiry status: pending, contacted, confirmed or cancelled.
- View, publish and hide tour experiences.
- Add new experiences to the PostgreSQL catalogue.

### Backend and data
- Node.js HTTP application serves the Vite production build and API routes.
- PostgreSQL connection pool using the `pg` driver.
- Parameterised SQL queries and server-side input validation.
- Protected admin endpoints using a bearer token and timing-safe comparison.
- Basic enquiry rate limiting, request size limits and security response headers.
- Health endpoint at `/api/health`.

## Technology

React 19, Vite 7, React Router, Bootstrap 5, Node.js, PostgreSQL, Neon and Render.

## Repository structure

```text
Tours-Website/
├── api/                  # Vercel-compatible serverless API handlers
├── database/schema.sql   # PostgreSQL schema and sample tour catalogue
├── lib/db.js             # Shared database helper for Vercel functions
├── server.js             # Full-stack Node server for Render
├── src/
│   ├── assets/           # Brand and destination imagery
│   ├── pages/            # Home, Explore, Gallery, About, Contact, Admin
│   ├── App.jsx
│   └── App.css
├── package.json
└── vercel.json
```

## Local development

Requirements: Node.js 20 or later and PostgreSQL.

1. Clone and install:

   ```bash
   git clone https://github.com/ClintonJuma/Tours-Website.git
   cd Tours-Website
   npm install
   ```

2. Configure environment variables in a local `.env` or your shell. Do not commit secrets:

   ```env
   DATABASE_URL=postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=require
   ADMIN_TOKEN=replace-with-a-long-random-secret
   NODE_ENV=development
   ```

3. Apply `database/schema.sql` to the dedicated `zabs_explorers` database. The schema uses `CREATE TABLE IF NOT EXISTS` and an upsert for the sample tour catalogue. Review the sample descriptions and prices before using them commercially.

4. Start the frontend development server:

   ```bash
   npm run dev
   ```

   For the full-stack production server, build and start:

   ```bash
   npm run build
   npm start
   ```

   Open http://localhost:3000 for the full-stack server. Vite development mode can be used for frontend-only work; use Vercel CLI if you specifically want to test the Vercel serverless functions locally.

## API reference

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Application and database health |
| GET | `/api/tours` | Public active tour catalogue |
| POST | `/api/bookings` | Submit a tour enquiry |
| GET | `/api/admin/bookings` | Protected enquiry list and summary |
| PATCH | `/api/admin/bookings/:reference` | Update enquiry status |
| GET | `/api/admin/tours` | Protected tour catalogue management |
| POST | `/api/admin/tours` | Create a tour |
| PATCH | `/api/admin/tours/:id` | Publish or hide a tour |

Admin endpoints require `Authorization: Bearer ADMIN_TOKEN`.

## Deployment

The Render web service is configured to build with `npm ci && npm run build`, start with `npm start`, and check health at `/api/health`. Set these environment variables in the Render dashboard:

- `DATABASE_URL`: connection string for the `zabs_explorers` database in the dedicated Neon project.
- `ADMIN_TOKEN`: a strong random secret for the private operations dashboard.
- `NODE_ENV`: `production`.

Never commit database credentials, admin tokens or other secrets to GitHub. The existing Vercel-compatible API handlers remain in the repository for Vercel deployments; the Render deployment uses `server.js` so the frontend and API run together.

## Data and operational notes

The current catalogue contains six sample experiences and the enquiry table is initially empty. Sample titles, descriptions, itineraries and KES prices are illustrative; they are not verified commercial offers. Confirm details with the operator before advertising them.

The enquiry flow stores requests and returns a reference. It does not confirm tour availability, accept payments, issue tickets or send email notifications. Staff must contact the traveller to confirm arrangements. Before public commercial use, configure a monitored business contact channel, privacy notice, retention policy and appropriate operational process for handling customer enquiries.
