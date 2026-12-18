import os
from fastapi import FastAPI
from dotenv import load_dotenv
from models import ChatRequest
from chat_engine import get_response
from crisis import contains_crisis_keywords, SAFETY_MESSAGE
from logger import log_chat
from doc_engine import query_documents
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()

app = FastAPI()

# allow cors for frontend to access the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to the AI-Powered Mental Health Chatbot!"}


@app.post("/chat")
def chat_with_memory(request: ChatRequest):
    session_id = request.session_id
    user_query = request.query
    personality = request.personality or "Friendly"
    is_anonymous = request.anonymous_mode

    # Crisis keyword check
    if contains_crisis_keywords(user_query):
        if not is_anonymous:
            log_chat(session_id, user_query, SAFETY_MESSAGE, is_crisis=True, sentiment="Crisis")
        return {"response": SAFETY_MESSAGE, "sentiment": "Crisis"}
    
    # Analyze sentiment
    from chat_engine import analyze_sentiment
    sentiment_data = analyze_sentiment(user_query)

    # Normal LLM response
    response = get_response(session_id, user_query, personality=personality)
    
    if not is_anonymous:
        log_chat(session_id, user_query, response, is_crisis=False, sentiment=sentiment_data["sentiment"])
    
    return {
        "response": response, 
        "sentiment": sentiment_data["sentiment"],
        "sentiment_score": sentiment_data["score"]
    }

@app.get("/mood-logs/{session_id}")
def get_mood_logs(session_id: str):
    import csv
    logs = []
    log_file = "chat_log.csv"
    if os.path.isfile(log_file):
        with open(log_file, mode="r", encoding="utf-8") as f:
            reader = csv.DictReader(f)
            for row in reader:
                if row["session_id"] == session_id:
                    logs.append(row)
    return logs[-10:] # Return last 10 for the tracker


@app.post("/doc-chat")
def chat_with_documents(request: ChatRequest):
    response = query_documents(request.query)
    return {"response": response}




