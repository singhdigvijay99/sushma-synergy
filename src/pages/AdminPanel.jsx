import React, { useEffect, useState } from "react";
import "./AdminPanel.css";

const API_URL = `${import.meta.env.VITE_API_URL}/api/apply`;

const AdminPanel = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  /* ================= AUTH CHECK ================= */

  useEffect(() => {
    const token = localStorage.getItem("adminToken");

    if (!token) {
      window.location.href = "/admin-login";
    }
  }, []);

  /* ================= FETCH ================= */

  const fetchApplications = async () => {
    try {
      const token = localStorage.getItem("adminToken");

      const res = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${token}` // ✅ IMPORTANT
        }
      });

      const data = await res.json();
      setApplications(data);

    } catch (error) {
      console.error("FETCH ERROR:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  /* ================= DELETE ================= */

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("adminToken");

      await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}` // ✅ IMPORTANT
        }
      });

      setApplications((prev) => prev.filter((item) => item._id !== id));

    } catch (error) {
      console.error("DELETE ERROR:", error);
    }
  };

  /* ================= LOGOUT ================= */

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    window.location.href = "/admin-login";
  };

  /* ================= FILTER ================= */

  const filteredApps = applications.filter((app) =>
    app.name.toLowerCase().includes(search.toLowerCase()) ||
    app.role.toLowerCase().includes(search.toLowerCase())
  );

  /* ================= UI ================= */

  return (
    <div className="admin-page">

      {/* SIDEBAR */}
      <div className="admin-sidebar">
        <h2>SushMa</h2>
        <ul>
          <li className="active">Applications</li>
          <li>Analytics</li>
          <li>Settings</li>
        </ul>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* MAIN */}
      <div className="admin-main">

        {/* TOPBAR */}
        <div className="admin-topbar">
          <h1>Recruitment Dashboard</h1>

          <input
            type="text"
            placeholder="Search by name / role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* STATS */}
        <div className="admin-stats">
          <div className="stat-card glass">
            <h3>{applications.length}</h3>
            <p>Total Applications</p>
          </div>

          <div className="stat-card glass">
            <h3>{filteredApps.length}</h3>
            <p>Filtered Results</p>
          </div>

          <div className="stat-card glass">
            <h3>Live</h3>
            <p>Hiring Pipeline</p>
          </div>
        </div>

        {/* DATA */}
        {loading ? (
          <p className="loading">Loading...</p>
        ) : filteredApps.length === 0 ? (
          <p className="loading">No applications found</p>
        ) : (
          <div className="admin-grid">
            {filteredApps.map((app) => (
              <div className="admin-card glass" key={app._id}>

                <h3>{app.name}</h3>

                <p><strong>Email:</strong> {app.email}</p>
                <p><strong>Phone:</strong> {app.phone}</p>
                <p><strong>Role:</strong> {app.role}</p>

                <div className="card-actions">

                  <a
                    href={`${import.meta.env.VITE_API_URL}/${app.resume}`}
                    target="_blank"
                    rel="noreferrer"
                    className="resume-btn"
                  >
                    View Resume
                  </a>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(app._id)}
                  >
                    Delete
                  </button>

                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminPanel;