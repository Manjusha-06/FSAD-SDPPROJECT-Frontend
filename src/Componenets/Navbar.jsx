import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username");
  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("role");
    navigate("/login");
  };

  const navLinkStyle = ({ isActive }) => ({
    textDecoration: "none",
    color: "#ffffff",
    fontWeight: isActive ? "700" : "500",
    padding: "8px 14px",
    borderRadius: "8px",
    transition: "0.3s",
  });

  return (
    <nav
      style={{
        background: "#0f172a",
        color: "#fff",
        padding: "16px 32px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >
      <Link
        to="/"
        style={{
          color: "#ffffff",
          textDecoration: "none",
          fontSize: "24px",
          fontWeight: "bold",
        }}
      >
        CampusConnect
      </Link>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          flexWrap: "wrap",
        }}
      >
        <NavLink to="/" style={navLinkStyle}>Home</NavLink>

        {!token && (
          <>
            <NavLink to="/login" style={navLinkStyle}>Login</NavLink>
            <NavLink to="/register" style={navLinkStyle}>Register</NavLink>
          </>
        )}

        {token && role === "ADMIN" && (
          <>
            <NavLink to="/admin/dashboard" style={navLinkStyle}>
              Admin Dashboard
            </NavLink>
            <NavLink to="/admin/activities" style={navLinkStyle}>
              Manage Activities
            </NavLink>
          </>
        )}

        {token && role === "USER" && (
          <>
            <NavLink to="/user/dashboard" style={navLinkStyle}>
              Student Portal
            </NavLink>
            <NavLink to="/activities" style={navLinkStyle}>
              Activities
            </NavLink>
          </>
        )}

        {token && (
          <>
            <span style={{ color: "#e2e8f0", fontWeight: "600" }}>
              {username}
            </span>
            <span
              style={{
                background: role === "ADMIN" ? "#dc2626" : "#16a34a",
                color: "#fff",
                padding: "6px 12px",
                borderRadius: "999px",
                fontSize: "14px",
                fontWeight: "600",
              }}
            >
              {role}
            </span>
            <button
              onClick={logout}
              style={{
                background: "#ffffff",
                color: "#0f172a",
                border: "none",
                padding: "8px 16px",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}