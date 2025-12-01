# backend/app/ai/tools/fetch_history_tool.py
from typing import List
from ...models.interaction import Interaction

def fetch_history_tool(db_session, hcp_id: str) -> List[Interaction]:
    items = db_session.query(Interaction).filter(Interaction.hcp_id == hcp_id).order_by(Interaction.created_at.desc()).limit(20).all()
    return items
