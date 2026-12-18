import os
from langchain_groq import ChatGroq
from dotenv import load_dotenv

load_dotenv()

def get_llm(model_name: str = "llama-3.3-70b-versatile", temperature: float = 0.7):
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        print("\n[!] ERROR: GROQ_API_KEY not found in environment or .env file.")
        print("[!] Please set your key to enable AI Chat features.\n")
        # Return a dummy LLM or raise a clearer error
        raise ValueError("GROQ_API_KEY is missing. Please set it in backend/.env")
        
    return ChatGroq(
        api_key=api_key,
        model_name=model_name,
        temperature=temperature
    )
