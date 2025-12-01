import { useState } from "react";
import LogInteractionForm from "../components/LogInteractionForm";
import ChatInterface from "../components/ChatInterface";
import "../styles/LogInteractionPage.css";

export default function LogInteractionPage() {
  const [mode, setMode] = useState("form");

  return (
    <div className="hcp-wrapper">
      {/* Header */}
      <div className="hcp-header">
        <h2>Log HCP Interaction</h2>
      </div>

      <div className="hcp-container">
        {/* LEFT PANEL — FORM */}
        <div className="hcp-left">
          <LogInteractionForm />
        </div>

        {/* RIGHT PANEL — AI ASSISTANT */}
        <div className="hcp-right">
          <ChatInterface />
        </div>
      </div>
    </div>
  );
}
