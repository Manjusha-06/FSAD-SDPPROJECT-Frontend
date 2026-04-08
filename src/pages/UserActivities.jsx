import { useEffect, useState } from "react";
import Navbar from "../Componenets/Navbar";

export default function UserActivities() {
  const [activities, setActivities] = useState([]);
  const [myActivities, setMyActivities] = useState([]);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");
  const BASE_URL = "http://localhost:2026";

  useEffect(() => {
    if (!token) {
      setMessage("Please login first");
      return;
    }

    loadActivities();
    loadMyActivities();
  }, [token]);

  const loadActivities = async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/user/activities`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error("Failed to load activities");
      }

      const data = await res.json();
      setActivities(data);
    } catch (err) {
      console.error(err);
      setMessage("Unable to load activities");
    }
  };

  const loadMyActivities = async () => {
    try {
      const res = await fetch(`${BASE_URL}/api/user/activities/my`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error("Failed to load registered activities");
      }

      const data = await res.json();
      setMyActivities(data);
    } catch (err) {
      console.error(err);
      setMessage("Unable to load your registered activities");
    }
  };

  const registerActivity = async (id) => {
    try {
      const res = await fetch(`${BASE_URL}/api/user/activities/register/${id}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      const data = await res.json();
      setMessage(data.message || "Done");

      if (!res.ok) {
        throw new Error(data.message || "Registration failed");
      }

      await loadActivities();
      await loadMyActivities();
    } catch (err) {
      console.error(err);
      setMessage("Registration failed");
    }
  };

  const isRegistered = (id) => {
    return myActivities.some((activity) => activity.id === id);
  };

  return (
    <>
      <Navbar />

      <div style={styles.page}>
        <div style={styles.container}>
          <div style={styles.hero}>
            <p style={styles.badge}>Student Activities</p>
            <h2 style={styles.heading}>Explore and Register for Activities</h2>
            <p style={styles.subtext}>
              Browse the available extracurricular activities and manage the ones
              you have already registered for.
            </p>
          </div>

          {message && <div style={styles.messageBox}>{message}</div>}

          <section style={styles.section}>
            <h3 style={styles.sectionTitle}>Available Activities</h3>

            <div style={styles.grid}>
              {activities.length > 0 ? (
                activities.map((activity) => (
                  <div key={activity.id} style={styles.card}>
                    <div>
                      <h4 style={styles.cardTitle}>{activity.title}</h4>
                      <p style={styles.cardDescription}>{activity.description}</p>
                      <p style={styles.dateText}>Date: {activity.date}</p>
                    </div>

                    {isRegistered(activity.id) ? (
                      <button disabled style={styles.disabledBtn}>
                        Registered
                      </button>
                    ) : (
                      <button
                        onClick={() => registerActivity(activity.id)}
                        style={styles.registerBtn}
                      >
                        Register
                      </button>
                    )}
                  </div>
                ))
              ) : (
                <div style={styles.emptyBox}>
                  <h4 style={styles.emptyTitle}>No activities available</h4>
                  <p style={styles.emptyText}>
                    New extracurricular events and clubs will appear here once they
                    are added by the admin.
                  </p>
                </div>
              )}
            </div>
          </section>

          <section style={styles.section}>
            <h3 style={styles.sectionTitle}>My Registered Activities</h3>

            <div style={styles.grid}>
              {myActivities.length > 0 ? (
                myActivities.map((activity) => (
                  <div key={activity.id} style={styles.myCard}>
                    <h4 style={styles.cardTitle}>{activity.title}</h4>
                    <p style={styles.cardDescription}>{activity.description}</p>
                    <p style={styles.dateText}>Date: {activity.date}</p>
                    <span style={styles.statusTag}>Enrolled</span>
                  </div>
                ))
              ) : (
                <div style={styles.emptyBoxBlue}>
                  <h4 style={styles.emptyTitle}>No registered activities yet</h4>
                  <p style={styles.emptyText}>
                    You have not joined any activity yet. Register from the available
                    activities section above to get started.
                  </p>
                </div>
              )}
            </div>
          </section>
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
    maxWidth: "1150px",
    margin: "0 auto",
  },
  hero: {
    background: "linear-gradient(135deg, #1d4ed8, #2563eb)",
    color: "#fff",
    padding: "36px",
    borderRadius: "20px",
    boxShadow: "0 12px 28px rgba(37, 99, 235, 0.22)",
    marginBottom: "24px",
  },
  badge: {
    display: "inline-block",
    background: "rgba(255,255,255,0.18)",
    padding: "8px 14px",
    borderRadius: "999px",
    fontSize: "14px",
    fontWeight: "600",
    marginBottom: "14px",
  },
  heading: {
    fontSize: "34px",
    fontWeight: "800",
    marginBottom: "12px",
  },
  subtext: {
    fontSize: "17px",
    color: "#dbeafe",
    lineHeight: "1.7",
    maxWidth: "760px",
  },
  messageBox: {
    background: "#ecfeff",
    color: "#0f766e",
    border: "1px solid #99f6e4",
    padding: "14px 18px",
    borderRadius: "12px",
    marginBottom: "20px",
    fontWeight: "600",
  },
  section: {
    marginTop: "28px",
  },
  sectionTitle: {
    fontSize: "25px",
    color: "#111827",
    marginBottom: "18px",
    fontWeight: "800",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "#ffffff",
    borderRadius: "18px",
    padding: "22px",
    boxShadow: "0 8px 22px rgba(0,0,0,0.06)",
    border: "1px solid #e5e7eb",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    minHeight: "220px",
  },
  myCard: {
    background: "#eff6ff",
    borderRadius: "18px",
    padding: "22px",
    boxShadow: "0 8px 22px rgba(0,0,0,0.05)",
    border: "1px solid #bfdbfe",
    minHeight: "220px",
  },
  cardTitle: {
    fontSize: "21px",
    fontWeight: "700",
    color: "#111827",
    marginBottom: "10px",
  },
  cardDescription: {
    fontSize: "15px",
    color: "#4b5563",
    lineHeight: "1.7",
    marginBottom: "14px",
  },
  dateText: {
    color: "#1d4ed8",
    fontWeight: "600",
    marginBottom: "16px",
  },
  registerBtn: {
    marginTop: "auto",
    padding: "10px 16px",
    background: "#16a34a",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "15px",
  },
  disabledBtn: {
    marginTop: "auto",
    padding: "10px 16px",
    background: "#9ca3af",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "not-allowed",
    fontWeight: "700",
    fontSize: "15px",
  },
  statusTag: {
    display: "inline-block",
    marginTop: "8px",
    background: "#2563eb",
    color: "#fff",
    padding: "7px 12px",
    borderRadius: "999px",
    fontSize: "13px",
    fontWeight: "700",
  },
  emptyBox: {
    gridColumn: "1 / -1",
    background: "#ffffff",
    border: "1px dashed #cbd5e1",
    borderRadius: "16px",
    padding: "30px",
    textAlign: "center",
  },
  emptyBoxBlue: {
    gridColumn: "1 / -1",
    background: "#eff6ff",
    border: "1px dashed #93c5fd",
    borderRadius: "16px",
    padding: "30px",
    textAlign: "center",
  },
  emptyTitle: {
    fontSize: "20px",
    color: "#111827",
    marginBottom: "10px",
  },
  emptyText: {
    color: "#6b7280",
    lineHeight: "1.7",
    maxWidth: "620px",
    margin: "0 auto",
  },
};