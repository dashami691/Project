# backend/app/ai/tools/summarize_tool.py
"""
Tool: summarize_interaction
Uses Groq's gemma2-9b-it model via HTTP API to summarize given text.
This is a light wrapper — set GROQ_API_KEY in env.
"""
import os
import requests
from ...config import settings

def summarize_text_via_groq(text: str, max_tokens: int = 300) -> str:
    # Minimal demonstrative implementation using Groq REST API style.
    if not settings.GROQ_API_KEY:
        # fallback simple summary
        return (text[:800] + "...") if len(text) > 800 else text

    api_url = f"{settings.GROQ_API_URL}/models/gemma2-9b-it/completions"
    headers = {
        "Authorization": f"Bearer {settings.GROQ_API_KEY}",
        "Content-Type": "application/json"
    }
    payload = {
        "input": f"Summarize the following medical interaction notes concisely:\n\n{text}",
        "max_output_tokens": max_tokens
    }
    try:
        resp = requests.post(api_url, headers=headers, json=payload, timeout=15)
        resp.raise_for_status()
        data = resp.json()
        # Groq returns output structure; adapt accordingly:
        if "output" in data:
            # output could be a list of strings or objects; adapt safely:
            out = data["output"]
            if isinstance(out, list):
                return " ".join([str(x) for x in out])
            return str(out)
        # fallback
        return data.get("completion", "") or ""
    except Exception as e:
        # On error, return truncated notes
        return (text[:800] + "...") if len(text) > 800 else text
