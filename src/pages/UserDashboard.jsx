import Navbar from "../Componenets/Navbar";
import { Link } from "react-router-dom";

export default function UserDashboard() {
  const username = localStorage.getItem("username");

  return (
    <>
      <Navbar />

      <div style={styles.page}>
        <div style={styles.container}>
          <div style={styles.heroCard}>
            <p style={styles.badge}>Student Dashboard</p>
            <h2 style={styles.heading}>Welcome, {username}</h2>
            <p style={styles.subtext}>
              Explore extracurricular opportunities, register for events, and keep
              track of your participation all in one place.
            </p>

            <Link to="/activities" style={styles.ctaButton}>
              Check Available Activities
            </Link>
          </div>

          <div style={styles.grid}>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Upcoming Activities</h3>
              <p style={styles.cardText}>
                View the latest clubs, sports, and campus events available for students.
              </p>
            </div>

            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Easy Registration</h3>
              <p style={styles.cardText}>
                Register quickly for activities that match your interests and schedule.
              </p>
            </div>

            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Participation Tracking</h3>
              <p style={styles.cardText}>
                Track the activities you joined and stay updated with your involvement.
              </p>
            </div>

            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Event Updates</h3>
              <p style={styles.cardText}>
                Receive important updates about upcoming events and student activity news.
              </p>
            </div>
          </div>

          <div style={styles.noteBox}>
            <p style={styles.noteText}>
              To get started, please check the <strong>Activities</strong> page and
              register for the extracurricular events that interest you.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #eef4ff 0%, #f8fafc 50%, #ecfdf5 100%)",
    padding: "30px 20px",
  },
  container: {
    maxWidth: "1100px",
    margin: "0 auto",
  },
  heroCard: {
    background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
    color: "#ffffff",
    padding: "40px",
    borderRadius: "20px",
    boxShadow: "0 12px 30px rgba(37, 99, 235, 0.25)",
    marginBottom: "30px",
  },
  badge: {
    display: "inline-block",
    background: "rgba(255,255,255,0.18)",
    padding: "8px 14px",
    borderRadius: "999px",
    fontSize: "14px",
    fontWeight: "600",
    marginBottom: "16px",
  },
  heading: {
    fontSize: "36px",
    marginBottom: "14px",
    fontWeight: "800",
  },
  subtext: {
    fontSize: "18px",
    lineHeight: "1.7",
    color: "#dbeafe",
    marginBottom: "24px",
    maxWidth: "700px",
  },
  ctaButton: {
    display: "inline-block",
    textDecoration: "none",
    background: "#ffffff",
    color: "#1d4ed8",
    padding: "12px 22px",
    borderRadius: "10px",
    fontWeight: "700",
    boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "20px",
    marginBottom: "28px",
  },
  card: {
    background: "#ffffff",
    padding: "24px",
    borderRadius: "16px",
    boxShadow: "0 8px 22px rgba(0,0,0,0.06)",
    border: "1px solid #e5e7eb",
  },
  cardTitle: {
    fontSize: "20px",
    marginBottom: "10px",
    color: "#111827",
  },
  cardText: {
    color: "#4b5563",
    lineHeight: "1.7",
    fontSize: "15px",
  },
  noteBox: {
    background: "#fff7ed",
    borderLeft: "5px solid #f59e0b",
    padding: "20px",
    borderRadius: "14px",
    boxShadow: "0 6px 16px rgba(0,0,0,0.05)",
  },
  noteText: {
    margin: 0,
    color: "#7c2d12",
    fontSize: "16px",
    lineHeight: "1.7",
  },
};