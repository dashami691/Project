# AI-First CRM — HCP Log Interaction (Full Project)

This repository contains a full-stack sample implementation of an **AI-first CRM** HCP module focusing on the **Log Interaction Screen**.  
It includes a React frontend (Vite + Redux Toolkit), a FastAPI backend, a LangGraph-style agent wrapper, and Groq LLM integration for summarization.

---

## Contents

- `backend/` — FastAPI app with SQLAlchemy models, LangGraph-style agent, and tools.
- `frontend/` — Vite + React app with a Log Interaction page, chat mode, and Redux state.
- `README.md` — this file.

---

## Quick start (development)

### Prerequisites
- Python 3.10+
- Node.js 18+
- PostgreSQL running and accessible
- (Optional) a Groq API key for better summarization

### Backend setup

1. Copy `.env.example` to `.env` inside `backend/` and fill values.
