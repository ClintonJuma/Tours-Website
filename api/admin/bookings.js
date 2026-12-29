import { timingSafeEqual } from "node:crypto";
import { database, sendJson } from "../../lib/db.js";

function authorized(req) {
  const expected = process.env.ADMIN_TOKEN;
  const supplied = req.headers.authorization?.replace(/^Bearer\s+/i, "") || "";
  if (!expected || !supplied) return false;
  const a = Buffer.from(supplied);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return sendJson(res, 405, { error: "Method not allowed." });
  }
  if (!authorized(req)) {
    return sendJson(res, 401, { error: "Authentication required." });
  }
  try {
    const limit = Math.min(Math.max(Number(req.query?.limit) || 50, 1), 100);
    const { rows } = await database().query(
      `SELECT booking_ref, tour_title, full_name, email, phone,
              preferred_date, travelers, message, status, created_at
       FROM booking_requests ORDER BY created_at DESC LIMIT $1`,
      [limit]
    );
    return sendJson(res, 200, { bookings: rows });
  } catch (error) {
    console.error("Could not load admin enquiries:", error.message);
    return sendJson(res, 500, { error: "Enquiries are temporarily unavailable." });
  }
}
