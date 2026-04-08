import Navbar from "../Componenets/Navbar";

export default function OAuthHome() {
  return (
    <>
      <Navbar />
      <div style={{ padding: "40px", color: "white" }}>
        <h1>Welcome</h1>
        <p>You logged in using Google</p>
      </div>
    </>
  );
}