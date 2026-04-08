import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../Componenets/Navbar";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalActivities: 0,
    totalRegistrations: 0,
    upcomingEvents: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    fetch("http://localhost:2026/api/admin/dashboard", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch stats");
        return res.json();
      })
      .then((data) => {
        setStats(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  return (
    <>
      <Navbar />
      <div style={styles.page}>
        <div style={styles.container}>
          <div style={styles.header}>
            <h1 style={styles.title}>Admin Dashboard</h1>
            <p style={styles.subtitle}>
              Overview of activities and student participation
            </p>
          </div>

          {loading ? (
            <div style={styles.loadingGrid}>
              <div style={styles.skeletonCard} />
              <div style={styles.skeletonCard} />
              <div style={styles.skeletonCard} />
            </div>
          ) : (
            <div style={styles.statsGrid}>
              <StatCard
                value={stats.totalActivities}
                label="Total Activities"
                icon="🎯"
                color="#3b82f6"
              />
              <StatCard
                value={stats.totalRegistrations}
                label="Total Registrations"
                icon="📋"
                color="#10b981"
              />
              <StatCard
                value={stats.upcomingEvents}
                label="Upcoming Events"
                icon="📅"
                color="#f59e0b"
              />
            </div>
          )}

          <div style={styles.actionsSection}>
            <h3 style={styles.sectionTitle}>Quick Actions</h3>
            <div style={styles.actionButtons}>
              <Link to="/admin/activities" style={styles.primaryBtn}>
                <span style={styles.btnIcon}>📝</span>
                Manage Activities
              </Link>
              <Link to="/admin/participation" style={styles.secondaryBtn}>
                <span style={styles.btnIcon}>👥</span>
                View Participation
              </Link>
              <button style={styles.outlineBtn}>
                <span style={styles.btnIcon}>📊</span>
                Generate Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function StatCard({ value, label, icon, color }) {
  return (
    <div style={{ ...styles.statCard, borderLeftColor: color }}>
      <div style={styles.statIcon} aria-hidden="true">
        {icon}
      </div>
      <div style={styles.statContent}>
        <h3 style={styles.statValue}>{value}</h3>
        <p style={styles.statLabel}>{label}</p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
    paddingBottom: "40px",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "32px 24px",
  },
  header: {
    marginBottom: "40px",
    textAlign: "left",
  },
  title: {
    fontSize: "clamp(1.75rem, 4vw, 2.5rem)",
    fontWeight: "800",
    background: "linear-gradient(135deg, #1e293b 0%, #334155 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    margin: "0 0 8px 0",
    lineHeight: "1.1",
  },
  subtitle: {
    fontSize: "1.125rem",
    color: "#64748b",
    margin: 0,
    fontWeight: "500",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "24px",
    marginBottom: "48px",
  },
  loadingGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "24px",
    marginBottom: "48px",
  },
  skeletonCard: {
    height: "120px",
    background: "#f1f5f9",
    borderRadius: "16px",
    padding: "24px",
    animation: "shimmer 1.5s ease-in-out infinite",
    background: "linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%)",
    backgroundSize: "200% 100%",
  },
  statCard: {
    background: "#ffffff",
    padding: "28px 24px",
    borderRadius: "20px",
    boxShadow: "0 4px 24px rgba(0, 0, 0, 0.06)",
    border: "1px solid #f1f5f9",
    borderLeft: "4px solid",
    display: "flex",
    gap: "16px",
    transition: "all 0.2s ease",
    cursor: "default",
  },
  statIcon: {
    width: "48px",
    height: "48px",
    borderRadius: "12px",
    background: "linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "1.5rem",
    flexShrink: 0,
  },
  statContent: {
    flex: 1,
  },
  statValue: {
    fontSize: "2.25rem",
    fontWeight: "800",
    color: "#1e293b",
    margin: "0 0 4px 0",
    lineHeight: "1.1",
  },
  statLabel: {
    fontSize: "0.875rem",
    color: "#64748b",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    margin: 0,
  },
  actionsSection: {
    background: "#ffffff",
    borderRadius: "24px",
    padding: "40px",
    boxShadow: "0 8px 32px rgba(0, 0, 0, 0.08)",
  },
  sectionTitle: {
    fontSize: "1.5rem",
    fontWeight: "700",
    color: "#1e293b",
    margin: "0 0 24px 0",
  },
  actionButtons: {
    display: "flex",
    gap: "16px",
    flexWrap: "wrap",
  },
  primaryBtn: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "16px 28px",
    background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
    color: "white",
    textDecoration: "none",
    borderRadius: "14px",
    fontWeight: "600",
    fontSize: "1rem",
    boxShadow: "0 8px 24px rgba(59, 130, 246, 0.3)",
    transition: "all 0.2s ease",
    border: "none",
    cursor: "pointer",
  },
  secondaryBtn: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "16px 28px",
    background: "#ffffff",
    color: "#3b82f6",
    textDecoration: "none",
    borderRadius: "14px",
    fontWeight: "600",
    fontSize: "1rem",
    boxShadow: "0 4px 16px rgba(59, 130, 246, 0.15)",
    transition: "all 0.2s ease",
    border: "2px solid #3b82f6",
    cursor: "pointer",
  },
  outlineBtn: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "16px 28px",
    background: "transparent",
    color: "#64748b",
    borderRadius: "14px",
    fontWeight: "600",
    fontSize: "1rem",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
    transition: "all 0.2s ease",
    border: "2px solid #e2e8f0",
    cursor: "pointer",
  },
  btnIcon: {
    fontSize: "1.25rem",
  },
};

// Add this to your global CSS or inline in a style tag
const globalStyles = `
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
`;

document.head.insertAdjacentHTML("beforeend", `<style>${globalStyles}</style>`);