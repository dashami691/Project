import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { callAgent } from "../store/interactionSlice";

export default function ChatInterface({ onSend }) {
  const [messages, setMessages] = useState([
    { from: "agent", text: "Hello! You can ask to summarize an interaction or fetch HCP history. Example: 'Summarize interaction 3'." }
  ]);
  const [input, setInput] = useState("");
  const dispatch = useDispatch();

  async function send() {
    if (!input.trim()) return;
    const text = input.trim();
    setMessages(prev => [...prev, { from: "user", text }]);
    setInput("");

    // naive command parser: detect "summarize interaction {id}" or "fetch history {hcp_id}"
    let actionPayload = null;
    if (text.toLowerCase().startsWith("summarize interaction")) {
      const parts = text.split(" ");
      const id = parseInt(parts[2] || parts[3]);
      actionPayload = { action: "summarize_interaction", interaction_id: id };
    } else if (text.toLowerCase().startsWith("fetch history")) {
      const parts = text.split(" ");
      const hcp = parts[2];
      actionPayload = { action: "fetch_history", hcp_id: hcp };
    } else {
      actionPayload = { action: "fetch_hcp_data", hcp_id: text };
    }

    dispatch(callAgent(actionPayload)).then(resp=>{
      const payload = resp.payload || resp;
      let reply = "Action completed";
      if (payload && payload.summary) reply = `Summary: ${payload.summary}`;
      else if (payload && payload.hcp) reply = `HCP: ${payload.hcp.name} (${payload.hcp.speciality})`;
      else if (payload && payload.history) reply = `History entries: ${payload.history.length}`;
      setMessages(prev => [...prev, { from: "agent", text: reply }]);
    }).catch(err=>{
      setMessages(prev => [...prev, { from: "agent", text: "Agent error: " + (err.message||String(err)) }]);
    });
  }

  return (
    <div className="card">
      <div style={{height:320, overflowY:"auto", padding:8, border:"1px solid #eee", borderRadius:8}}>
        {messages.map((m,i)=>(
          <div key={i} style={{marginBottom:8, textAlign: m.from === "user" ? "right" : "left"}}>
            <div style={{display:"inline-block", padding:8, borderRadius:8, background: m.from==="user" ? "#eef2ff" : "#f3f4f6"}}>
              <div style={{fontSize:14}}>{m.text}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{display:"flex", gap:8, marginTop:8}}>
        <input value={input} onChange={e=>setInput(e.target.value)} style={{flex:1, padding:8}} placeholder="Type 'summarize interaction 3' or 'fetch history HCP-123'"/>
        <button className="button" onClick={send}>Send</button>
      </div>
    </div>
  );
}
