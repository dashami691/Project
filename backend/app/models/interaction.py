# backend/app/models/interaction.py
from sqlalchemy import Column, Integer, String, Text, DateTime, func
from sqlalchemy import ForeignKey
from ..database import Base
from sqlalchemy.orm import relationship

class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)
    hcp_id = Column(String(128), index=True, nullable=False)
    hcp_name = Column(String(256), nullable=False)
    interaction_type = Column(String(64), nullable=False)  # e.g., "visit", "call"
    notes = Column(Text, nullable=True)
    summary = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
