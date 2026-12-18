from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from typing import List, Optional, Union
from datetime import datetime
from core.llm import get_llm
from core.database import get_db
from sqlalchemy.orm import Session
from models.database_models import JournalEntry as DBJournalEntry
from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer

router = APIRouter(prefix="/journal", tags=["Journaling"])
analyzer = SentimentIntensityAnalyzer()
llm = get_llm()

from datetime import datetime, timedelta

def parse_uid(user_id: Union[str, int, None]) -> int:
    if isinstance(user_id, int):
        return user_id
    if isinstance(user_id, str) and user_id.isdigit():
        return int(user_id)
    return 1

def record_user_activity(user_id: Union[str, int, None], db: Session) -> dict:
    from models.database_models import User
    uid = parse_uid(user_id)
    user = db.query(User).filter(User.id == uid).first()
    if not user:
        return {"streak": 0, "activities_today": 0}
        
    today_str = datetime.utcnow().strftime("%Y-%m-%d")
    yesterday_str = (datetime.utcnow() - timedelta(days=1)).strftime("%Y-%m-%d")
    
    if user.last_active_date != today_str and user.last_active_date != yesterday_str and user.last_active_date != "":
        user.current_streak = 0
        
    if user.last_active_date != today_str:
        user.last_active_date = today_str
        user.activities_today = 1
    else:
        user.activities_today += 1
        if user.activities_today == 2:
            user.current_streak += 1
            
    db.commit()
    db.refresh(user)
    return {"streak": user.current_streak, "activities_today": user.activities_today}

class JournalEntryRequest(BaseModel):
    user_id: Union[str, int]
    content: str
    timestamp: Optional[datetime] = None

class JournalResponse(BaseModel):
    id: str
    content: str
    sentiment: dict
    reflection: str
    triggers: List[str]
    streak: int
    activities_today: int

@router.post("/entry", response_model=JournalResponse)
async def create_journal_entry(entry: JournalEntryRequest, db: Session = Depends(get_db)):
    # Sentiment analysis
    sentiment_scores = analyzer.polarity_scores(entry.content)
    
    # AI Reflection & Trigger Extraction
    prompt = f"""Review this journal entry and provide:
    1. A short empathetic reflection.
    2. A list of potential emotional triggers.
    3. Recurring patterns if any.
    
    Entry: {entry.content}
    
    Format:
    Reflection: [text]
    Triggers: [item1, item2]
    """
    
    ai_response = llm.invoke(prompt).content
    try:
        reflection = ai_response.split("Reflection:")[1].split("Triggers:")[0].strip()
        triggers_raw = ai_response.split("Triggers:")[1].strip().replace("[", "").replace("]", "").split(",")
        triggers = [t.strip() for t in triggers_raw if t.strip()]
    except Exception:
        reflection = "Thank you for sharing your thoughts. Acknowledging your feelings is a powerful step towards emotional balance."
        triggers = ["#Reflection", "#Mindfulness"]
        
    uid = parse_uid(entry.user_id)

    # Save to Database
    db_journal = DBJournalEntry(
        user_id=uid,
        content=entry.content,
        sentiment_data=sentiment_scores,
        reflection=reflection,
        triggers=triggers
    )
    db.add(db_journal)
    db.commit()
    db.refresh(db_journal)
    
    streak_data = record_user_activity(entry.user_id, db)
    
    return JournalResponse(
        id=str(db_journal.id),
        content=entry.content,
        sentiment=sentiment_scores,
        reflection=reflection,
        triggers=triggers,
        streak=streak_data["streak"],
        activities_today=streak_data["activities_today"]
    )

@router.get("/summary/{user_id}")
async def get_journal_summary(user_id: str, db: Session = Depends(get_db)):
    uid = parse_uid(user_id)
    journals = db.query(DBJournalEntry).filter(DBJournalEntry.user_id == uid).all()
    
    triggers = []
    for j in journals:
        if j.triggers:
            triggers.extend(j.triggers)
    top_triggers = list(set(triggers))[:5] if triggers else ["Work pressure", "Sleep deprivation"]
    
    return {
        "weekly_mood": "Rising",
        "top_triggers": top_triggers,
        "positivity_ratio": 0.75
    }
