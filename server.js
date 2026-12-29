import http from "node:http";
import { createReadStream, existsSync, statSync } from "node:fs";
import { extname, resolve, sep } from "node:path";
import { timingSafeEqual } from "node:crypto";
import { fileURLToPath } from "node:url";
import pg from "pg";

const { Pool } = pg;
const root = fileURLToPath(new URL(".", import.meta.url));
const dist = resolve(root, "dist");
const port = Number(process.env.PORT || 3000);
const pool = process.env.DATABASE_URL ? new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : undefined,
  max: 5,
  idleTimeoutMillis: 10000,
  connectionTimeoutMillis: 10000,
}) : null;

const mime = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png",
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
  ".ico": "image/x-icon", ".woff2": "font/woff2", ".json": "application/json; charset=utf-8"
};
const rateBuckets = new Map();

function json(res, status, payload) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff"
  });
  res.end(JSON.stringify(payload));
}

function readBody(req) {
  return new Promise((resolveBody, reject) => {
    let raw = "";
    req.on("data", chunk => {
      raw += chunk;
      if (raw.length > 20000) {
        reject(new Error("Request body is too large."));
        req.destroy();
      }
    });
    req.on("end", () => {
      try { resolveBody(raw ? JSON.parse(raw) : {}); }
      catch { reject(new Error("Request body must be valid JSON.")); }
    });
    req.on("error", reject);
  });
}

const clean = (value, max = 2000) => typeof value === "string" ? value.trim().slice(0, max) : "";
function database() {
  if (!pool) throw new Error("DATABASE_URL is not configured.");
  return pool;
}
function authorized(req) {
  const expected = process.env.ADMIN_TOKEN || "";
  const supplied = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  if (!expected || !supplied) return false;
  const a = Buffer.from(supplied);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
function rateLimited(req) {
  const ip = req.headers["x-forwarded-for"]?.split(",")[0]?.trim() || req.socket.remoteAddress || "unknown";
  const now = Date.now();
  const bucket = rateBuckets.get(ip);
  if (!bucket || now - bucket.start > 10 * 60 * 1000) {
    rateBuckets.set(ip, { start: now, count: 1 });
    return false;
  }
  bucket.count += 1;
  return bucket.count > 8;
}
function slugify(value) {
  return clean(value, 120).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 100);
}
function validTour(body) {
  const title = clean(body.title, 140);
  const category = clean(body.category, 60);
  const region = clean(body.region, 100);
  const description = clean(body.description, 1200);
  const duration = Number(body.duration_days);
  const price = Number(body.price_kes);
  const imageKey = ["maasaimara", "kisumu", "mombasa", "mtkenya", "techhub", "turkana"].includes(body.image_key) ? body.image_key : "maasaimara";
  if (title.length < 3 || !category || !region || description.length < 20 ||
      !Number.isInteger(duration) || duration < 1 || duration > 60 ||
      !Number.isInteger(price) || price < 0 || price > 100000000) return null;
  return { title, category, region, description, duration, price, imageKey };
}

async function api(req, res, url) {
  const path = url.pathname;
  if (path === "/api/health" && req.method === "GET") {
    try {
      await database().query("SELECT 1");
      return json(res, 200, { status: "ok", database: "connected" });
    } catch (error) {
      console.error("Health check failed:", error.message);
      return json(res, 503, { status: "unavailable", database: "disconnected" });
    }
  }

  if (path === "/api/tours" && req.method === "GET") {
    try {
      const { rows } = await database().query(
        "SELECT id, slug, title, category, region, duration_days, price_kes, description, image_key, featured FROM tours WHERE active = TRUE ORDER BY featured DESC, id ASC"
      );
      return json(res, 200, { tours: rows });
    } catch (error) {
      console.error("Tours query failed:", error.message);
      return json(res, 500, { error: "Tours are temporarily unavailable." });
    }
  }

  if (path === "/api/bookings" && req.method === "POST") {
    if (rateLimited(req)) return json(res, 429, { error: "Too many requests. Please wait a few minutes and try again." });
    let body;
    try { body = await readBody(req); } catch (error) { return json(res, 400, { error: error.message }); }
    if (clean(body.website, 200)) return json(res, 200, { success: true });
    const fullName = clean(body.fullName, 120);
    const email = clean(body.email, 254).toLowerCase();
    const phone = clean(body.phone, 30);
    const tourSlug = clean(body.tourSlug, 100);
    const preferredDate = clean(body.preferredDate, 10);
    const message = clean(body.message, 2000);
    const travelers = Number(body.travelers);
    if (fullName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        phone.length < 7 || !Number.isInteger(travelers) || travelers < 1 ||
        travelers > 30 || !tourSlug || body.consent !== true) {
      return json(res, 400, { error: "Please complete all required fields with valid details and consent." });
    }
    if (preferredDate && (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate) || Number.isNaN(Date.parse(preferredDate)))) {
      return json(res, 400, { error: "Please enter a valid preferred date." });
    }
    try {
      const db = database();
      const tourResult = await db.query("SELECT id, title FROM tours WHERE slug = $1 AND active = TRUE", [tourSlug]);
      if (!tourResult.rowCount) return json(res, 404, { error: "That tour is no longer available. Please refresh and choose another." });
      const tour = tourResult.rows[0];
      const result = await db.query(
        `INSERT INTO booking_requests (tour_id, tour_title, full_name, email, phone, preferred_date, travelers, message)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING booking_ref, created_at`,
        [tour.id, tour.title, fullName, email, phone, preferredDate || null, travelers, message]
      );
      return json(res, 201, {
        success: true,
        bookingReference: result.rows[0].booking_ref,
        message: "Your enquiry has been received. Our team will contact you to discuss availability and confirm the details."
      });
    } catch (error) {
      console.error("Booking request failed:", error.message);
      return json(res, 500, { error: "We could not submit your enquiry right now. Please try again later." });
    }
  }

  if (path.startsWith("/api/admin/")) {
    if (!authorized(req)) return json(res, 401, { error: "Administrator authentication required." });

    if (path === "/api/admin/bookings" && req.method === "GET") {
      try {
        const limit = Math.min(Math.max(Number(url.searchParams.get("limit")) || 100, 1), 200);
        const [bookings, stats] = await Promise.all([
          database().query(
            "SELECT booking_ref, tour_title, full_name, email, phone, preferred_date, travelers, message, status, created_at FROM booking_requests ORDER BY created_at DESC LIMIT $1",
            [limit]
          ),
          database().query("SELECT COUNT(*)::int AS total, COUNT(*) FILTER (WHERE status='pending')::int AS pending, COUNT(*) FILTER (WHERE status='contacted')::int AS contacted, COUNT(*) FILTER (WHERE status='confirmed')::int AS confirmed FROM booking_requests")
        ]);
        return json(res, 200, { bookings: bookings.rows, stats: stats.rows[0] });
      } catch (error) {
        console.error("Admin bookings failed:", error.message);
        return json(res, 500, { error: "Enquiries are temporarily unavailable." });
      }
    }

    if (path === "/api/admin/tours" && req.method === "GET") {
      try {
        const { rows } = await database().query("SELECT id, slug, title, category, region, duration_days, price_kes, description, image_key, featured, active FROM tours ORDER BY id");
        return json(res, 200, { tours: rows });
      } catch (error) {
        console.error("Admin tours failed:", error.message);
        return json(res, 500, { error: "Tour management is temporarily unavailable." });
      }
    }

    if (path === "/api/admin/tours" && req.method === "POST") {
      let body;
      try { body = await readBody(req); } catch (error) { return json(res, 400, { error: error.message }); }
      const fields = validTour(body);
      if (!fields) return json(res, 400, { error: "Please provide a valid title, category, region, description, duration and price." });
      const slug = slugify(body.slug || fields.title);
      if (!slug) return json(res, 400, { error: "A valid tour title is required." });
      try {
        const { rows } = await database().query(
          `INSERT INTO tours (slug,title,category,region,duration_days,price_kes,description,image_key,featured,active)
           VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,TRUE)
           RETURNING id,slug,title,category,region,duration_days,price_kes,description,image_key,featured,active`,
          [slug,fields.title,fields.category,fields.region,fields.duration,fields.price,fields.description,fields.imageKey,body.featured===true]
        );
        return json(res, 201, { tour: rows[0] });
      } catch (error) {
        if (error.code === "23505") return json(res, 409, { error: "A tour with that title or URL slug already exists." });
        console.error("Tour create failed:", error.message);
        return json(res, 500, { error: "The tour could not be created." });
      }
    }

    const bookingMatch = path.match(/^\/api\/admin\/bookings\/([A-Za-z0-9-]+)$/);
    if (bookingMatch && req.method === "PATCH") {
      let body;
      try { body = await readBody(req); } catch (error) { return json(res, 400, { error: error.message }); }
      const status = clean(body.status, 20);
      if (!["pending", "contacted", "confirmed", "cancelled"].includes(status)) return json(res, 400, { error: "Invalid enquiry status." });
      try {
        const result = await database().query(
          "UPDATE booking_requests SET status=$1 WHERE booking_ref=$2 RETURNING booking_ref,status",
          [status, bookingMatch[1]]
        );
        if (!result.rowCount) return json(res, 404, { error: "Enquiry not found." });
        return json(res, 200, { booking: result.rows[0] });
      } catch (error) {
        console.error("Booking update failed:", error.message);
        return json(res, 500, { error: "The enquiry could not be updated." });
      }
    }

    const tourMatch = path.match(/^\/api\/admin\/tours\/(\d+)$/);
    if (tourMatch && req.method === "PATCH") {
      let body;
      try { body = await readBody(req); } catch (error) { return json(res, 400, { error: error.message }); }
      if (typeof body.active !== "boolean") return json(res, 400, { error: "An active true/false value is required." });
      try {
        const result = await database().query(
          "UPDATE tours SET active=$1, updated_at=NOW() WHERE id=$2 RETURNING id,title,active",
          [body.active, Number(tourMatch[1])]
        );
        if (!result.rowCount) return json(res, 404, { error: "Tour not found." });
        return json(res, 200, { tour: result.rows[0] });
      } catch (error) {
        console.error("Tour update failed:", error.message);
        return json(res, 500, { error: "The tour could not be updated." });
      }
    }

    return json(res, 404, { error: "Admin endpoint not found." });
  }

  return json(res, 404, { error: "API route not found." });
}

const server = http.createServer(async (req, res) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  if (url.pathname.startsWith("/api/")) {
    try { await api(req, res, url); }
    catch (error) {
      console.error("Unhandled API error:", error.message);
      if (!res.headersSent) json(res, 500, { error: "An unexpected server error occurred." });
    }
    return;
  }

  let requested = decodeURIComponent(url.pathname);
  if (requested === "/") requested = "/index.html";
  const candidate = resolve(dist, `. ${requested}`.trim());
  if (!candidate.startsWith(dist + sep) && candidate !== resolve(dist, "index.html")) {
    res.writeHead(400); return res.end("Bad request");
  }
  const file = existsSync(candidate) && statSync(candidate).isFile() ? candidate : resolve(dist, "index.html");
  if (!existsSync(file)) { res.writeHead(503); return res.end("Application is building. Please try again shortly."); }
  res.writeHead(200, { "Content-Type": mime[extname(file)] || "application/octet-stream", "Cache-Control": file.endsWith("index.html") ? "no-cache" : "public, max-age=31536000, immutable" });
  createReadStream(file).pipe(res);
});

server.listen(port, "0.0.0.0", () => console.log(`Zabs Explorers listening on port ${port}`));
process.on("SIGTERM", async () => { server.close(); if (pool) await pool.end(); });
