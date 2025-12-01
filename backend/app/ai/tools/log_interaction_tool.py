# backend/app/ai/tools/log_interaction_tool.py
from typing import Dict, Any
from ..tools.summarize_tool import summarize_text_via_groq

def log_interaction_tool(db_session, interaction_obj) -> Dict[str, Any]:
    """
    Save interaction (already saved by router). Optionally call summarizer and entity extractor
    (here we just summarize).
    """
    notes = interaction_obj.notes or ""
    summary = summarize_text_via_groq(notes)
    # return result dict so agent can update DB
    return {"summary": summary}
