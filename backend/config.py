import os

from dotenv import load_dotenv
from langchain_openai import ChatOpenAI

load_dotenv()

GROQ_MODEL = os.getenv("GROQ_MODEL", "llama-3.1-8b-instant")
GROQ_BASE_URL = "https://api.groq.com/openai/v1"


def create_groq_llm(temperature: float) -> ChatOpenAI:
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        raise ValueError("GROQ_API_KEY is not configured")

    return ChatOpenAI(
        model=GROQ_MODEL,
        temperature=temperature,
        api_key=api_key,
        base_url=GROQ_BASE_URL,
    )


def groq_configuration_error() -> str:
    return (
        "Travel planning is temporarily unavailable because the Groq AI provider "
        "is not configured. Set GROQ_API_KEY and redeploy the backend."
    )
