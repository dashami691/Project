# backend/app/routers/interaction_router.py
from fastapi import APIRouter, Depends, HTTPException, Body
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from .. import models
from ..schemas.interaction_schema import InteractionCreate, InteractionUpdate, InteractionInDB
from ..ai.langgraph_agent import LangGraphAgent
from ..config import settings

router = APIRouter(prefix="/interactions", tags=["interactions"])

@router.post("/", response_model=InteractionInDB)
def create_interaction(payload: InteractionCreate, db: Session = Depends(get_db)):
    obj = models.interaction.Interaction(
        hcp_id=payload.hcp_id,
        hcp_name=payload.hcp_name,
        interaction_type=payload.interaction_type,
        notes=payload.notes
    )
    db.add(obj)
    db.commit()
    db.refresh(obj)

    agent = LangGraphAgent(db_session=db)
    summary = agent.summarize_interaction(obj)
    if summary:
        obj.summary = summary
        db.commit()
        db.refresh(obj)

    return obj

@router.put("/{interaction_id}", response_model=InteractionInDB)
def update_interaction(interaction_id: int, payload: InteractionUpdate, db: Session = Depends(get_db)):
    obj = db.query(models.interaction.Interaction).filter(models.interaction.Interaction.id == interaction_id).first()
    if not obj:
        raise HTTPException(status_code=404, detail="Interaction not found")
    for k, v in payload.model_dump(exclude_unset=True).items():
        setattr(obj, k, v)
    db.add(obj)
    db.commit()
    db.refresh(obj)
    return obj

@router.get("/{interaction_id}", response_model=InteractionInDB)
def get_interaction(interaction_id: int, db: Session = Depends(get_db)):
    obj = db.query(models.interaction.Interaction).filter(models.interaction.Interaction.id == interaction_id).first()
    if not obj:
        raise HTTPException(status_code=404, detail="Interaction not found")
    return obj

@router.get("/hcp/{hcp_id}", response_model=List[InteractionInDB])
def get_interactions_for_hcp(hcp_id: str, db: Session = Depends(get_db)):
    items = db.query(models.interaction.Interaction).filter(models.interaction.Interaction.hcp_id == hcp_id).order_by(models.interaction.Interaction.created_at.desc()).all()
    return items

@router.post("/agent")
def call_agent(payload: dict = Body(...), db: Session = Depends(get_db)):
    """
    Generic agent endpoint.
    Example payload:
    {
      "action": "summarize_interaction",
      "interaction_id": 12
    }
    Supported actions: summarize_interaction, fetch_hcp_data, fetch_history, edit_interaction
    """
    agent = LangGraphAgent(db_session=db)
    action = payload.get("action")
    if action == "summarize_interaction":
        iid = payload.get("interaction_id")
        obj = db.query(models.interaction.Interaction).filter(models.interaction.Interaction.id == iid).first()
        if not obj:
            raise HTTPException(status_code=404, detail="Interaction not found")
        summary = agent.summarize_interaction(obj)
        if summary:
            obj.summary = summary
            db.commit()
            db.refresh(obj)
        return {"ok": True, "summary": summary}
    elif action == "fetch_hcp_data":
        hcp_id = payload.get("hcp_id")
        return {"ok": True, "hcp": agent.fetch_hcp_data(hcp_id)}
    elif action == "fetch_history":
        hcp_id = payload.get("hcp_id")
        return {"ok": True, "history": [i.__dict__ for i in agent.fetch_interaction_history(db, hcp_id)]}
    elif action == "edit_interaction":
        iid = payload.get("interaction_id")
        updates = payload.get("updates", {})
        return agent.edit_interaction(db, iid, updates)
    else:
        raise HTTPException(status_code=400, detail="Unsupported action")
