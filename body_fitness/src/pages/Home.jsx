import React from "react";
import Navbar from "../components/Navbar";
import Chatbot from "../pages/Chatbot";

function Home() {
  return (
    <div>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <h1>Welcome to Health Assist</h1>
        <p>This is your home page.</p>
      </div>
      <Chatbot />
    </div>
  );
}

export default Home;