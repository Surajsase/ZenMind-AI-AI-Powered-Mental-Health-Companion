from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey, Text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship
from datetime import datetime

Base = declarative_base()

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Wellness profile
    wellness_score = Column(Float, default=0.0)
    preferred_personality = Column(String, default="Friendly")
    
    journals = relationship("JournalEntry", back_populates="owner")
    habits = relationship("WellnessHabit", back_populates="owner")

class JournalEntry(Base):
    __tablename__ = "journals"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    content = Column(Text)
    sentiment_score = Column(Float)
    primary_emotion = Column(String)
    triggers = Column(String) # Comma separated
    timestamp = Column(DateTime, default=datetime.utcnow)
    
    owner = relationship("User", back_populates="journals")

class WellnessHabit(Base):
    __tablename__ = "habits"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    habit_type = Column(String) # sleep, water, exercise, meditation
    value = Column(Float)
    timestamp = Column(DateTime, default=datetime.utcnow)
    
    owner = relationship("User", back_populates="habits")

class ChatLog(Base):
    __tablename__ = "chat_logs"
    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(String, index=True)
    user_query = Column(Text)
    ai_response = Column(Text)
    agent_type = Column(String) # Therapist, Coach, etc.
    sentiment = Column(String)
    is_crisis = Column(Boolean, default=False)
    timestamp = Column(DateTime, default=datetime.utcnow)
