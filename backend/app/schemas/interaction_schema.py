# backend/app/schemas/interaction_schema.py
from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class InteractionBase(BaseModel):
    hcp_id: str = Field(..., example="HCP-12345")
    hcp_name: str = Field(..., example="Dr. Anita Sharma")
    interaction_type: str = Field(..., example="visit")
    notes: Optional[str] = Field(None, example="Discussed new formulation and dosing.")
    date: Optional[datetime] = None

class InteractionCreate(InteractionBase):
    pass

class InteractionUpdate(BaseModel):
    hcp_name: Optional[str] = None
    interaction_type: Optional[str] = None
    notes: Optional[str] = None
    summary: Optional[str] = None

class InteractionInDB(InteractionBase):
    id: int
    summary: Optional[str]
    created_at: Optional[datetime]
    updated_at: Optional[datetime]

    class Config:
        orm_mode = True
