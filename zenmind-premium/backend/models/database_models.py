from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey, Text, JSON
from sqlalchemy.orm import relationship
from datetime import datetime
from core.database import Base

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    role = Column(String, default="user")
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Emotional Twin Profile
    wellness_score = Column(Float, default=70.0)
    burnout_risk = Column(String, default="Low")
    social_energy = Column(Float, default=100.0)
    stress_level = Column(Float, default=20.0)

    # Streak & Activity Tracking
    current_streak = Column(Integer, default=0)
    last_active_date = Column(String, default="")
    activities_today = Column(Integer, default=0)
    
    journals = relationship("JournalEntry", back_populates="owner")
    habits = relationship("WellnessHabit", back_populates="owner")
    memories = relationship("MemorySnippet", back_populates="owner")
    therapy_sessions = relationship("TherapySession", back_populates="owner")

class JournalEntry(Base):
    __tablename__ = "journals"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    content = Column(Text)
    sentiment_data = Column(JSON) # Detailed scores
    reflection = Column(Text)
    triggers = Column(JSON) # List of extracted triggers
    timestamp = Column(DateTime, default=datetime.utcnow)
    
    owner = relationship("User", back_populates="journals")

class WellnessHabit(Base):
    __tablename__ = "habits"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    habit_type = Column(String) # sleep, water, exercise, meditation, social
    value = Column(Float)
    goal = Column(Float)
    timestamp = Column(DateTime, default=datetime.utcnow)
    
    owner = relationship("User", back_populates="habits")

class MemorySnippet(Base):
    __tablename__ = "memories"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    content = Column(Text)
    importance_score = Column(Float) # 0 to 1
    category = Column(String) # Event, Trigger, Preference, Goal
    created_at = Column(DateTime, default=datetime.utcnow)
    last_accessed = Column(DateTime, default=datetime.utcnow)
    
    owner = relationship("User", back_populates="memories")

class ChatSession(Base):
    __tablename__ = "chat_sessions"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    messages = Column(JSON) # Full conversation history
    overall_sentiment = Column(String)
    is_active = Column(Boolean, default=True)
    timestamp = Column(DateTime, default=datetime.utcnow)

class TherapySession(Base):
    __tablename__ = "therapy_sessions"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    mode = Column(String) # CBT, DBT, ACT
    thought = Column(Text)
    reframed_thought = Column(Text)
    ai_feedback = Column(Text)
    timestamp = Column(DateTime, default=datetime.utcnow)
    
    owner = relationship("User", back_populates="therapy_sessions")
