import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchInteractionsByHcp, setActive } from "../store/interactionSlice";

export default function InteractionList({ onSelect }) {
  // For demo, show interactions from store; need hcp id to fetch — simplified
  const dispatch = useDispatch();
  const items = useSelector(s => s.interactions.list);

  useEffect(()=> {
    // no-op: the parent page triggers fetch when HCP is selected
  }, []);

  function selectItem(it) {
    dispatch(setActive(it));
    if (onSelect) onSelect(it);
  }

  return (
    <div className="card">
      <h3>Recent Interactions</h3>
      {items.length === 0 ? (
        <div className="small muted">No interactions yet.</div>
      ) : (
        <div style={{display:"grid", gap:8}}>
          {items.map(it=>(
            <div key={it.id} style={{padding:8, borderRadius:8, border:"1px solid #eee", cursor:"pointer"}} onClick={()=>selectItem(it)}>
              <div style={{fontWeight:600}}>{it.hcp_name} <span style={{fontWeight:400, color:"#6b7280"}}>({it.interaction_type})</span></div>
              <div style={{fontSize:12, color:"#6b7280"}}>{it.notes?.slice(0,80)}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
