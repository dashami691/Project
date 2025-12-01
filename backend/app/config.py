# backend/app/config.py
import os

class Settings:
    """
    Simple settings container using environment variables.
    This avoids relying on BaseSettings (pydantic-settings).
    """
    APP_NAME: str = os.getenv("APP_NAME", "AI-First CRM - HCP Module")
    DEBUG: bool = os.getenv("DEBUG", "True").lower() in ("1", "true", "yes")
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./crm.db")
    GROQ_API_KEY: str = os.getenv("GROQ_API_KEY", "")
    GROQ_API_URL: str = os.getenv("GROQ_API_URL", "https://api.groq.com/v1")
    LANGGRAPH_ENABLED: bool = os.getenv("LANGGRAPH_ENABLED", "True").lower() in ("1", "true", "yes")

settings = Settings()
