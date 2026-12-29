import { database, sendJson } from "../lib/db.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return sendJson(res, 405, { error: "Method not allowed." });
  }
  try {
    const { rows } = await database().query(
      `SELECT id, slug, title, category, region, duration_days,
              price_kes, description, image_key, featured
       FROM tours WHERE active = TRUE ORDER BY featured DESC, id ASC`
    );
    return sendJson(res, 200, { tours: rows });
  } catch (error) {
    console.error("Could not load tours:", error.message);
    return sendJson(res, 500, { error: "Tours are temporarily unavailable." });
  }
}
