import { useEffect, useState } from "react";
import Navbar from "../Componenets/Navbar";
import API from "../services/api";

export default function AdminActivities() {
  const [activities, setActivities] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");

  const loadActivities = () => {
    API.get("/admin/activities")
      .then((res) => setActivities(res.data))
      .catch((err) => {
        console.log(err);
        setMessage("Failed to load activities");
      });
  };

  useEffect(() => {
    loadActivities();
  }, []);

  const createActivity = async () => {
    if (!title || !description || !date) {
      setMessage("Please fill all fields");
      return;
    }

    try {
      await API.post("/admin/activities", {
        title,
        description,
        date,
      });

      setMessage("Activity created successfully");
      setTitle("");
      setDescription("");
      setDate("");
      loadActivities();
    } catch (err) {
      console.log(err);
      setMessage("Error creating activity");
    }
  };

  const deleteActivity = async (id) => {
    try {
      await API.delete(`/admin/activities/${id}`);
      setMessage("Activity deleted successfully");
      loadActivities();
    } catch (err) {
      console.log(err);
      setMessage("Error deleting activity");
    }
  };

  return (
    <>
      <Navbar />

      <div style={styles.page}>
        <div style={styles.container}>
          <div style={styles.header}>
            <h1 style={styles.title}>Manage Activities</h1>
            <p style={styles.subtitle}>
              Create, organize, and remove extracurricular activities for students.
            </p>
          </div>

          {message && <div style={styles.messageBox}>{message}</div>}

          <div style={styles.formCard}>
            <h2 style={styles.sectionTitle}>Create New Activity</h2>

            <div style={styles.formGrid}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Activity Title</label>
                <input
                  style={styles.input}
                  placeholder="Enter activity title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Activity Date</label>
                <input
                  type="date"
                  style={styles.input}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Description</label>
              <textarea
                style={styles.textarea}
                placeholder="Enter activity description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <button style={styles.createBtn} onClick={createActivity}>
              Create Activity
            </button>
          </div>

          <div style={styles.listHeader}>
            <h2 style={styles.sectionTitle}>All Activities</h2>
            <span style={styles.countBadge}>{activities.length} Total</span>
          </div>

          {activities.length === 0 ? (
            <div style={styles.emptyState}>
              <h3 style={{ marginBottom: "8px", color: "#1e293b" }}>No activities found</h3>
              <p style={{ color: "#64748b" }}>
                Start by creating your first extracurricular activity.
              </p>
            </div>
          ) : (
            <div style={styles.cardGrid}>
              {activities.map((a) => (
                <div key={a.id} style={styles.activityCard}>
                  <div style={styles.cardTop}>
                    <div>
                      <h3 style={styles.cardTitle}>{a.title}</h3>
                      <p style={styles.cardDate}>📅 {a.date}</p>
                    </div>
                  </div>

                  <p style={styles.cardDescription}>{a.description}</p>

                  <div style={styles.cardFooter}>
                    <button
                      style={styles.deleteBtn}
                      onClick={() => deleteActivity(a.id)}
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
    </>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%)",
    padding: "30px 16px 50px",
  },
  container: {
    maxWidth: "1150px",
    margin: "0 auto",
  },
  header: {
    marginBottom: "28px",
  },
  title: {
    margin: 0,
    fontSize: "clamp(2rem, 4vw, 2.8rem)",
    fontWeight: "800",
    color: "#0f172a",
  },
  subtitle: {
    marginTop: "8px",
    color: "#64748b",
    fontSize: "1rem",
  },
  messageBox: {
    marginBottom: "20px",
    background: "#dbeafe",
    color: "#1d4ed8",
    padding: "14px 16px",
    borderRadius: "12px",
    border: "1px solid #bfdbfe",
    fontWeight: "600",
  },
  formCard: {
    background: "#ffffff",
    borderRadius: "20px",
    padding: "28px",
    boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)",
    border: "1px solid #e2e8f0",
    marginBottom: "30px",
  },
  sectionTitle: {
    margin: "0 0 20px 0",
    color: "#0f172a",
    fontSize: "1.35rem",
    fontWeight: "700",
  },
  formGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "16px",
  },
  inputGroup: {
    marginBottom: "16px",
  },
  label: {
    display: "block",
    marginBottom: "8px",
    color: "#334155",
    fontWeight: "600",
    fontSize: "0.95rem",
  },
  input: {
    width: "100%",
    padding: "13px 14px",
    borderRadius: "12px",
    border: "1px solid #cbd5e1",
    fontSize: "1rem",
    outline: "none",
    background: "#f8fafc",
  },
  textarea: {
    width: "100%",
    minHeight: "120px",
    padding: "13px 14px",
    borderRadius: "12px",
    border: "1px solid #cbd5e1",
    fontSize: "1rem",
    outline: "none",
    resize: "vertical",
    background: "#f8fafc",
  },
  createBtn: {
    marginTop: "8px",
    background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
    color: "white",
    border: "none",
    padding: "14px 22px",
    borderRadius: "12px",
    fontWeight: "700",
    fontSize: "1rem",
    cursor: "pointer",
    boxShadow: "0 8px 20px rgba(37, 99, 235, 0.25)",
  },
  listHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    marginBottom: "18px",
    flexWrap: "wrap",
  },
  countBadge: {
    background: "#e0e7ff",
    color: "#3730a3",
    padding: "8px 14px",
    borderRadius: "999px",
    fontWeight: "700",
    fontSize: "0.9rem",
  },
  emptyState: {
    background: "#ffffff",
    border: "1px dashed #cbd5e1",
    borderRadius: "18px",
    padding: "40px 20px",
    textAlign: "center",
  },
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
  },
  activityCard: {
    background: "#ffffff",
    borderRadius: "18px",
    padding: "22px",
    boxShadow: "0 8px 24px rgba(15, 23, 42, 0.06)",
    border: "1px solid #e2e8f0",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  cardTop: {
    marginBottom: "14px",
  },
  cardTitle: {
    margin: 0,
    fontSize: "1.2rem",
    fontWeight: "700",
    color: "#0f172a",
  },
  cardDate: {
    marginTop: "8px",
    color: "#475569",
    fontSize: "0.95rem",
    fontWeight: "600",
  },
  cardDescription: {
    color: "#64748b",
    lineHeight: "1.6",
    marginBottom: "18px",
  },
  cardFooter: {
    display: "flex",
    justifyContent: "flex-end",
  },
  deleteBtn: {
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "10px 16px",
    borderRadius: "10px",
    fontWeight: "700",
    cursor: "pointer",
  },
};