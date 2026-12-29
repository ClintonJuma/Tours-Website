import { database, sendJson } from "../lib/db.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return sendJson(res, 405, { error: "Method not allowed." });
  }
  try {
    await database().query("SELECT 1");
    return sendJson(res, 200, { status: "ok", database: "connected" });
  } catch (error) {
    console.error("Health check failed:", error.message);
    return sendJson(res, 503, { status: "unavailable", database: "disconnected" });
  }
}
