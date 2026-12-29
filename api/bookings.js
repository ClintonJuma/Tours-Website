import { database, sendJson } from "../lib/db.js";

const clean = (value, max = 2000) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendJson(res, 405, { error: "Method not allowed." });
  }

  const body = req.body && typeof req.body === "object" ? req.body : {};
  // Quiet bot trap: humans should leave this field empty.
  if (clean(body.website, 200)) {
    return sendJson(res, 200, { success: true });
  }

  const fullName = clean(body.fullName, 120);
  const email = clean(body.email, 254).toLowerCase();
  const phone = clean(body.phone, 30);
  const tourSlug = clean(body.tourSlug, 100);
  const preferredDate = clean(body.preferredDate, 10);
  const message = clean(body.message, 2000);
  const travelers = Number(body.travelers);
  const consent = body.consent === true;

  if (fullName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      phone.length < 7 || !Number.isInteger(travelers) || travelers < 1 ||
      travelers > 30 || !tourSlug || !consent) {
    return sendJson(res, 400, { error: "Please complete all required fields with valid details and consent." });
  }
  if (preferredDate && !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
    return sendJson(res, 400, { error: "Please enter a valid preferred date." });
  }

  try {
    const db = database();
    const tourResult = await db.query(
      "SELECT id, title FROM tours WHERE slug = $1 AND active = TRUE",
      [tourSlug]
    );
    if (!tourResult.rowCount) {
      return sendJson(res, 404, { error: "That tour is no longer available. Please refresh and choose another." });
    }

    const tour = tourResult.rows[0];
    const result = await db.query(
      `INSERT INTO booking_requests
        (tour_id, tour_title, full_name, email, phone, preferred_date, travelers, message)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING booking_ref, created_at`,
      [tour.id, tour.title, fullName, email, phone, preferredDate || null, travelers, message]
    );

    return sendJson(res, 201, {
      success: true,
      bookingReference: result.rows[0].booking_ref,
      message: "Your enquiry has been received. The team will need to contact you to confirm availability and pricing.",
    });
  } catch (error) {
    console.error("Booking request failed:", error.message);
    return sendJson(res, 500, { error: "We could not submit your enquiry right now. Please try again later." });
  }
}
