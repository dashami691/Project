# backend/app/ai/langgraph_agent.py
"""
A compact LangGraph-like agent orchestration class.
It wires the 5 tools together and exposes methods used by the API:
 - summarize_interaction(obj)
 - log_interaction(payload)    (not used directly since create route saves to DB)
 - edit_interaction(...)
 - fetch_hcp_data(...)
 - fetch_interaction_history(...)
"""
from typing import Any
from .tools.summarize_tool import summarize_text_via_groq
from .tools.log_interaction_tool import log_interaction_tool
from .tools.edit_interaction_tool import edit_interaction_tool
from .tools.fetch_hcp_tool import fetch_hcp_tool
from .tools.fetch_history_tool import fetch_history_tool

class LangGraphAgent:
    def __init__(self, db_session=None):
        self.db = db_session
        # memory represented as simple conversation buffer for demo:
        self.memory = []

    def summarize_interaction(self, interaction_obj) -> str:
        text = (interaction_obj.notes or "")
        # Use summarizer
        summary = summarize_text_via_groq(text, max_tokens=300)
        return summary

    def log_interaction(self, db_session, interaction_payload: dict):
        # stub - create and return record
        # In this minimal agent we expect the router to create DB entry and then agent called to augment it.
        return {"ok": True}

    def edit_interaction(self, db_session, interaction_id: int, updates: dict):
        return edit_interaction_tool(db_session, interaction_id, updates)

    def fetch_hcp_data(self, hcp_id: str):
        return fetch_hcp_tool(hcp_id)

    def fetch_interaction_history(self, db_session, hcp_id: str):
        return fetch_history_tool(db_session, hcp_id)
