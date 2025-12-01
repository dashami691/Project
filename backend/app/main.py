# backend/app/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import interaction_router
from .database import engine, Base
from .config import settings

# Create DB tables if not present (for quick dev). For production, use Alembic migrations.
Base.metadata.create_all(bind=engine)

app = FastAPI(title=settings.APP_NAME)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # set domain in prod
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# include routers
app.include_router(interaction_router.router)

@app.get("/")
def read_root():
    return {"status": "ok", "app": settings.APP_NAME}
