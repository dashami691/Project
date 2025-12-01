import React from "react";
import LogInteractionPage from "./pages/LogInteractionPage";

export default function App() {
  return (
    <div style={{fontFamily: "'Inter', sans-serif", padding: 24, maxWidth: 1100, margin: "0 auto"}}>
      <header style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20}}>
        <h1 style={{margin:0}}>AI-First CRM — HCP Log Interaction</h1>
        <div>Demo</div>
      </header>
      <main>
        <LogInteractionPage />
      </main>
    </div>
  );
}
