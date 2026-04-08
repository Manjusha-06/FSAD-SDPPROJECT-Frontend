import Navbar from "../Componenets/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <div style={styles.page}>
        <div style={styles.overlay}>
          <div style={styles.heroCard}>
            <p style={styles.badge}>Student Clubs • Sports • Events</p>

            <h1 style={styles.title}>Welcome to Extracurricular Activities</h1>

            <p style={styles.subtitle}>
              Discover, join, and manage activities that shape skills, confidence,
              teamwork, and leadership beyond the classroom.
            </p>

            <div style={styles.quoteBox}>
              <p style={styles.quote}>
                “Extracurricular activities are like those special ingredients that
                add flavour to an individual's personality.”
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

const styles = {
  page: {
    minHeight: "calc(100vh - 80px)",
    background:
      "linear-gradient(135deg, #4f46e5 0%, #3b82f6 45%, #22c55e 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 20px",
  },
  overlay: {
    width: "100%",
    maxWidth: "1100px",
    display: "flex",
    justifyContent: "center",
  },
  heroCard: {
    background: "rgba(255,255,255,0.12)",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    border: "1px solid rgba(255,255,255,0.18)",
    borderRadius: "24px",
    padding: "50px 40px",
    color: "#ffffff",
    textAlign: "center",
    boxShadow: "0 10px 30px rgba(0,0,0,0.18)",
    maxWidth: "850px",
  },
  badge: {
    display: "inline-block",
    background: "rgba(255,255,255,0.18)",
    padding: "8px 16px",
    borderRadius: "999px",
    fontSize: "14px",
    fontWeight: "600",
    marginBottom: "20px",
    letterSpacing: "0.5px",
  },
  title: {
    fontSize: "52px",
    fontWeight: "800",
    marginBottom: "18px",
    lineHeight: "1.2",
  },
  subtitle: {
    fontSize: "19px",
    lineHeight: "1.8",
    color: "#e5eefc",
    marginBottom: "28px",
  },
  quoteBox: {
    marginTop: "10px",
    padding: "22px",
    background: "rgba(255,255,255,0.14)",
    borderLeft: "5px solid #ffffff",
    borderRadius: "14px",
  },
  quote: {
    fontSize: "20px",
    fontStyle: "italic",
    lineHeight: "1.7",
    color: "#ffffff",
    margin: 0,
  },
};