# backend/app/ai/tools/edit_interaction_tool.py
from typing import Dict, Any

def edit_interaction_tool(db_session, interaction_id: int, updates: Dict[str, Any]):
    """
    Applies updates to an existing interaction.
    """
    from ...models.interaction import Interaction
    obj = db_session.query(Interaction).filter(Interaction.id == interaction_id).first()
    if not obj:
        return {"error": "not_found"}
    for k, v in updates.items():
        if hasattr(obj, k):
            setattr(obj, k, v)
    db_session.add(obj)
    db_session.commit()
    db_session.refresh(obj)
    return {"ok": True, "interaction": obj}
