import { useState } from "react";
import "./LogInteractionForm.css";

function LogInteractionForm() {
  const [form, setForm] = useState({
    hcpName: "",
    interactionType: "",
    date: "",
    time: "",
    attendees: "",
    topics: "",
    materials: [],
    samples: [],
    sentiment: "neutral",
    outcomes: "",
    followUp: "",
  });

  const update = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
  };

  return (
    <div className="form-card">
      <h3 className="section-title">Interaction Details</h3>

      <div className="grid-2">
        <div className="input-group">
          <label>HCP Name</label>
          <input
            type="text"
            placeholder="Search or select HCP..."
            value={form.hcpName}
            onChange={(e) => update("hcpName", e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Interaction Type</label>
          <select
            value={form.interactionType}
            onChange={(e) => update("interactionType", e.target.value)}
          >
            <option value="">Select...</option>
            <option value="Meeting">Meeting</option>
            <option value="Call">Call</option>
          </select>
        </div>
      </div>

      <div className="grid-2">
        <div className="input-group">
          <label>Date</label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => update("date", e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Time</label>
          <input
            type="time"
            value={form.time}
            onChange={(e) => update("time", e.target.value)}
          />
        </div>
      </div>

      <div className="input-group">
        <label>Attendees</label>
        <input
          type="text"
          placeholder="Enter names or search..."
          value={form.attendees}
          onChange={(e) => update("attendees", e.target.value)}
        />
      </div>

      <div className="input-group">
        <label>Topics Discussed</label>
        <textarea
          placeholder="Enter key discussion points..."
          value={form.topics}
          onChange={(e) => update("topics", e.target.value)}
        />
      </div>

      <button className="voice-btn">🎤 Summarize from Voice Note</button>

      <h4 className="sub-title">Materials Shared / Samples Distributed</h4>

      <div className="material-box">No materials added.</div>

      <div className="add-btn">+ Add Sample</div>

      <h4 className="sub-title">Observed/ Inferred HCP Sentiment</h4>

      <div className="sentiment-box">
        <label><input type="radio" name="sentiment" /> Positive</label>
        <label><input type="radio" name="sentiment" /> Neutral</label>
        <label><input type="radio" name="sentiment" /> Negative</label>
      </div>

      <div className="input-group">
        <label>Outcomes</label>
        <textarea
          placeholder="Key outcomes or agreements..."
          value={form.outcomes}
          onChange={(e) => update("outcomes", e.target.value)}
        />
      </div>

      <div className="input-group">
        <label>Follow-up Actions</label>
        <textarea
          placeholder="Enter next steps..."
          value={form.followUp}
          onChange={(e) => update("followUp", e.target.value)}
        />
      </div>
    </div>
  );
}

export default LogInteractionForm;
