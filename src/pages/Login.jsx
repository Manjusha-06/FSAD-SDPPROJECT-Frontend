import { useState } from "react";
import API from "../services/api";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async () => {
    if (!username || !password) {
      setMessage("Please enter username and password");
      return;
    }

    try {
      const res = await API.post("/auth/login", {
        username,
        password,
      });

      console.log("LOGIN RESPONSE FULL:", res);
      console.log("LOGIN RESPONSE DATA:", res.data);
      console.log("TOKEN VALUE:", res.data?.token);
      console.log("ROLE VALUE:", res.data?.role);

      if (!res.data || !res.data.token) {
        setMessage("Token not received from backend");
        return;
      }

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("username", username);
      localStorage.setItem("role", res.data.role || "USER");

      console.log("AFTER SAVE TOKEN:", localStorage.getItem("token"));
      console.log("AFTER SAVE ROLE:", localStorage.getItem("role"));

      if (res.data.role === "ADMIN") {
  window.location.href = "/admin-dashboard";
} else {
  window.location.href = "/user-dashboard";
}
    } catch (err) {
      console.log("LOGIN ERROR:", err);
      console.log("LOGIN ERROR RESPONSE:", err.response);
      console.log("LOGIN ERROR DATA:", err.response?.data);

      if (err.response?.status === 401) {
        setMessage("Invalid username or password");
      } else if (err.response?.status === 403) {
        setMessage("Access denied");
      } else {
        setMessage("Login failed");
      }
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.overlay}>
        <div style={styles.card}>
          <div style={styles.header}>
            <h2 style={styles.title}>Welcome Back</h2>
            <p style={styles.subtitle}>
              Sign in to access your student activity portal
            </p>
          </div>

          {message && <div style={styles.messageBox}>{message}</div>}

          <div style={styles.formGroup}>
            <label style={styles.label}>Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={styles.input}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
            />
          </div>

          <button onClick={handleLogin} style={styles.loginBtn}>
            Login
          </button>

          <div style={styles.divider}>
            <span style={styles.dividerText}>OR</span>
          </div>

          <a
            style={styles.googleBtn}
            href="http://localhost:2026/oauth2/authorization/google"
          >
            <span style={styles.googleIcon}>G</span>
            Continue with Google
          </a>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #dbeafe 0%, #eff6ff 45%, #e0e7ff 100%)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },
  overlay: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "100%",
    maxWidth: "430px",
    background: "rgba(255, 255, 255, 0.92)",
    backdropFilter: "blur(10px)",
    borderRadius: "22px",
    padding: "34px 28px",
    boxShadow: "0 20px 50px rgba(30, 41, 59, 0.12)",
    border: "1px solid rgba(255,255,255,0.7)",
  },
  header: {
    textAlign: "center",
    marginBottom: "24px",
  },
  title: {
    margin: 0,
    fontSize: "2rem",
    fontWeight: "800",
    color: "#0f172a",
  },
  subtitle: {
    marginTop: "8px",
    color: "#64748b",
    fontSize: "0.98rem",
    lineHeight: "1.5",
  },
  messageBox: {
    background: "#fee2e2",
    color: "#b91c1c",
    border: "1px solid #fecaca",
    padding: "12px 14px",
    borderRadius: "12px",
    marginBottom: "18px",
    fontWeight: "600",
    fontSize: "0.95rem",
  },
  formGroup: {
    marginBottom: "18px",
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
    padding: "14px 14px",
    borderRadius: "12px",
    border: "1px solid #cbd5e1",
    background: "#f8fafc",
    fontSize: "1rem",
    color: "#0f172a",
    outline: "none",
    boxSizing: "border-box",
  },
  loginBtn: {
    width: "100%",
    marginTop: "8px",
    padding: "14px",
    border: "none",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
    color: "white",
    fontSize: "1rem",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 10px 24px rgba(37, 99, 235, 0.28)",
  },
  divider: {
    position: "relative",
    textAlign: "center",
    margin: "22px 0",
    borderTop: "1px solid #e2e8f0",
  },
  dividerText: {
    position: "relative",
    top: "-11px",
    background: "white",
    padding: "0 12px",
    color: "#64748b",
    fontWeight: "600",
    fontSize: "0.9rem",
  },
  googleBtn: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    textDecoration: "none",
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid #dbeafe",
    background: "#ffffff",
    color: "#0f172a",
    fontWeight: "700",
    boxSizing: "border-box",
    boxShadow: "0 6px 18px rgba(15, 23, 42, 0.06)",
  },
  googleIcon: {
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    background: "#f1f5f9",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#2563eb",
    fontWeight: "800",
  },
};