import { useState } from "react";
import { Link } from "react-router-dom";

function Admin() {
  const [token, setToken] = useState("");
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  async function loadBookings(event) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/admin/bookings", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to access enquiries.");
      setBookings(data.bookings || []);
      setAuthenticated(true);
    } catch (err) {
      setAuthenticated(false);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="container my-5">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div><p className="text-uppercase text-primary fw-semibold mb-1">Staff access</p><h1 className="h2 fw-bold mb-0">Enquiry dashboard</h1></div>
        <Link to="/" className="btn btn-outline-secondary">Back to website</Link>
      </div>
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body p-4">
          <h2 className="h5 fw-bold">Administrator sign-in</h2>
          <p className="small text-muted">Enter the ADMIN_TOKEN configured in the Vercel project environment variables. The token is held only in this page's memory.</p>
          <form className="row g-2" onSubmit={loadBookings}>
            <div className="col"><label className="visually-hidden" htmlFor="adminToken">Administrator token</label>
              <input className="form-control" id="adminToken" type="password" autoComplete="current-password" value={token} onChange={(e) => setToken(e.target.value)} required /></div>
            <div className="col-auto"><button className="btn btn-primary" type="submit" disabled={loading}>{loading ? "Checking…" : "View enquiries"}</button></div>
          </form>
          {error && <p className="alert alert-danger mt-3 mb-0">{error}</p>}
        </div>
      </div>

      {authenticated && <section>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h4 fw-bold mb-0">Recent requests</h2>
          <span className="badge text-bg-primary">{bookings.length} shown</span>
        </div>
        {bookings.length === 0 ? <p className="alert alert-info">No enquiries have been received yet.</p> :
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead><tr><th>Reference / Date</th><th>Customer</th><th>Tour</th><th>Travellers</th><th>Preferred date</th><th>Message</th><th>Status</th></tr></thead>
              <tbody>{bookings.map((item) => <tr key={item.booking_ref}>
                <td><strong>{item.booking_ref}</strong><br /><small className="text-muted">{new Date(item.created_at).toLocaleString()}</small></td>
                <td>{item.full_name}<br /><small>{item.email}<br />{item.phone}</small></td>
                <td>{item.tour_title}</td>
                <td>{item.travelers}</td>
                <td>{item.preferred_date ? new Date(item.preferred_date).toLocaleDateString() : "Not specified"}</td>
                <td style={{ minWidth: 180 }}>{item.message || "—"}</td>
                <td><span className="badge text-bg-secondary">{item.status}</span></td>
              </tr>)}</tbody>
            </table>
          </div>}
        <button className="btn btn-outline-secondary btn-sm" onClick={() => { setAuthenticated(false); setBookings([]); setToken(""); }}>Sign out</button>
      </section>}
    </section>
  );
}

export default Admin;
