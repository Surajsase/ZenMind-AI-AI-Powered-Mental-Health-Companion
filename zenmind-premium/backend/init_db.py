from core.database import engine, Base, SessionLocal
from models.database_models import User, JournalEntry, WellnessHabit, MemorySnippet, ChatSession, TherapySession
from sqlalchemy import text

def init_db():
    print("Initializing Database...")
    Base.metadata.create_all(bind=engine)
    print("Database tables created successfully.")

    db = SessionLocal()
    try:
        # Ensure role column exists in existing SQLite database
        try:
            db.execute(text("ALTER TABLE users ADD COLUMN role VARCHAR DEFAULT 'user'"))
            db.commit()
            print("Schema migration: Added 'role' column to users table.")
        except Exception:
            pass
            
        try:
            db.execute(text("ALTER TABLE users ADD COLUMN current_streak INTEGER DEFAULT 0"))
            db.execute(text("ALTER TABLE users ADD COLUMN last_active_date VARCHAR DEFAULT ''"))
            db.execute(text("ALTER TABLE users ADD COLUMN activities_today INTEGER DEFAULT 0"))
            db.commit()
            print("Schema migration: Added streak tracking columns to users table.")
        except Exception:
            pass

        # Check and create 4 dummy accounts for testing
        dummy_accounts = [
            {"email": "john@example.com", "username": "John Doe", "password": "password123", "role": "user", "wellness": 85.0, "stress": 25.0},
            {"email": "sarah@example.com", "username": "Sarah Connor", "password": "password123", "role": "user", "wellness": 72.0, "stress": 40.0},
            {"email": "david@example.com", "username": "David Miller", "password": "password123", "role": "user", "wellness": 90.0, "stress": 18.0},
            {"email": "admin@zenmind.ai", "username": "System Admin", "password": "password123", "role": "admin", "wellness": 95.0, "stress": 15.0}
        ]

        for acc in dummy_accounts:
            existing = db.query(User).filter(User.email == acc["email"]).first()
            if not existing:
                print(f"Creating dummy account: {acc['email']} ({acc['role']})")
                new_user = User(
                    username=acc["username"],
                    email=acc["email"],
                    hashed_password=acc["password"],
                    role=acc["role"],
                    wellness_score=acc["wellness"],
                    stress_level=acc["stress"]
                )
                db.add(new_user)
                db.commit()
                db.refresh(new_user)

                # Add sample Chat Session
                welcome_msg = {"sender": "ai", "text": f"Welcome back, {acc['username']}! I am your AI Therapist. How are you feeling today?"}
                user_msg = {"sender": "user", "text": "I am feeling very good and calm today." if acc['role'] == 'user' else "System diagnostics operating perfectly."}
                chat = ChatSession(user_id=new_user.id, messages=[welcome_msg, user_msg], overall_sentiment="Feeling good and calm" if acc['role'] == 'user' else "System Check")
                db.add(chat)

                # Add sample Journal Entry
                journal = JournalEntry(
                    user_id=new_user.id,
                    content=f"Today was a productive day. I practiced my breathing exercises and felt very grounded.",
                    reflection="Excellent cognitive reframing and emotional regulation observed.",
                    triggers=["#Productivity", "#Calm", "#Mindfulness"]
                )
                db.add(journal)

                # Add sample Therapy Session
                therapy = TherapySession(
                    user_id=new_user.id,
                    mode="CBT",
                    thought="I was worried about my upcoming presentation.",
                    reframed_thought="I have prepared thoroughly and I am fully capable of delivering a great presentation.",
                    ai_feedback="Wonderful job identifying the cognitive distortion (catastrophizing) and reframing it with objective evidence."
                )
                db.add(therapy)
                db.commit()

        print("Dummy accounts and sample data verified successfully.")
    except Exception as e:
        print(f"Error seeding database: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    init_db()
