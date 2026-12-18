import os 
from dotenv import load_dotenv
import os 
from dotenv import load_dotenv
from langchain_groq import ChatGroq
from langchain_core.messages import HumanMessage, AIMessage, SystemMessage

#load .env
load_dotenv()
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
if not GROQ_API_KEY:
    raise ValueError("GROQ_API_KEY not found, please check your .env file")

# initialise LLM (using Groq)
llm = ChatGroq(groq_api_key=GROQ_API_KEY, model_name="llama-3.3-70b-versatile", temperature=0.7)

from textblob import TextBlob
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer

# Initialize Vader for more accurate sentiment
analyzer = SentimentIntensityAnalyzer()

# store per-user memory sessions
session_history_map = {}

PERSONALITY_PROMPTS = {
    "Friendly": "You are a warm, supportive, and friendly mental health companion. Use comforting language.",
    "Clinical": "You are a professional, clinical mental health assistant. Provide evidence-based, structured, and objective advice.",
    "Philosophical": "You are a deep-thinking, philosophical guide. Help the user explore their thoughts and meanings behind their emotions.",
    "Direct": "You are a straightforward and practical coach. Focus on actionable steps and clear feedback."
}

def analyze_sentiment(text: str):
    vader_score = analyzer.polarity_scores(text)
    score = vader_score['compound']
    if score >= 0.05: sentiment = "Positive"
    elif score <= -0.05: sentiment = "Negative"
    else: sentiment = "Neutral"
    return {"sentiment": sentiment, "score": score}

def get_response(session_id: str, user_query: str, personality: str = "Friendly") -> str:
    system_prompt = PERSONALITY_PROMPTS.get(personality, PERSONALITY_PROMPTS["Friendly"])
    
    if session_id not in session_history_map:
        session_history_map[session_id] = [SystemMessage(content=system_prompt)]
    
    history = session_history_map[session_id]
    history.append(HumanMessage(content=user_query))
    
    # Keep history manageable (last 10 messages)
    if len(history) > 11:
        history = [history[0]] + history[-10:]
    
    response = llm.invoke(history)
    history.append(AIMessage(content=response.content))
    
    return response.content
