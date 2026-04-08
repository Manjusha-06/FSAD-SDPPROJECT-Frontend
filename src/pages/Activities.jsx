import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Componenets/Navbar";
import API from "../services/api";

export default function Activities() {
  const [activities, setActivities] = useState([]);
  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/activities")
      .then((res) => setActivities(res.data))
      .catch((err) => console.log(err));
  }, []);

  const registerActivity = async (id) => {
    try {
      await API.post(`/user/activities/register/${id}`);
      alert("Registered successfully");
      navigate("/my-activities");
    } catch (err) {
      alert("Error registering activity");
      console.log(err);
    }
  };

  return (
    <>
      <Navbar />

      <div className="page-container">
        <div className="dashboard" style={{ width: "700px" }}>
          <h2>Available Activities</h2>

          {activities.length === 0 ? (
            <p>No activities available</p>
          ) : (
            activities.map((a) => (
              <div
                key={a.id}
                style={{
                  marginTop: "20px",
                  padding: "15px",
                  border: "1px solid #ddd",
                  borderRadius: "10px",
                  background: "#f9f9f9",
                  textAlign: "left"
                }}
              >
                <h3>{a.title}</h3>
                <p>{a.description}</p>
                <p><strong>Date:</strong> {a.date}</p>

                {role === "USER" && (
                  <button onClick={() => registerActivity(a.id)}>
                    Register
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}