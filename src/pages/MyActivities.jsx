import { useEffect, useState } from "react";
import Navbar from "../Componenets/Navbar";
import API from "../services/api";

export default function MyActivities() {
  const [activities, setActivities] = useState([]);

  const loadMyActivities = () => {
    API.get("/user/activities/my")
      .then((res) => setActivities(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadMyActivities();
  }, []);

  return (
    <>
      <Navbar />

      <div className="page-container">
        <div className="dashboard" style={{ width: "700px" }}>
          <h2>My Activities</h2>

          {activities.length === 0 ? (
            <p>You have not registered for any activity yet.</p>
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
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}