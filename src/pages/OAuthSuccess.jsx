import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function OAuthSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const token = params.get("token");
    const username = params.get("username");
    const role = params.get("role");

    if (token) {
      localStorage.setItem("token", token);
      localStorage.setItem("username", username || "Google User");
      localStorage.setItem("role", role || "USER");

      if (role === "ADMIN") {
        navigate("/admin/dashboard");
      } else {
        navigate("/user/dashboard");
      }
    } else {
      navigate("/login");
    }
  }, [navigate]);

  return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Signing in...</h2>;
}