"""
Simple script to view all saved notes from the database
"""
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from database import User, Note
from datetime import datetime

# Create database connection
SQLALCHEMY_DATABASE_URL = "sqlite:///./notes.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def view_all_notes():
    """Display all notes from the database"""
    db = SessionLocal()
    try:
        # Get all users and their notes
        users = db.query(User).all()
        
        if not users:
            print("No users found in the database.")
            return
        
        print("=" * 80)
        print("ALL SAVED NOTES")
        print("=" * 80)
        print()
        
        total_notes = 0
        for user in users:
            notes = db.query(Note).filter(Note.user_id == user.id).all()
            
            if notes:
                print(f"User: {user.username} ({user.email})")
                print(f"Total Notes: {len(notes)}")
                print("-" * 80)
                
                for note in notes:
                    total_notes += 1
                    print(f"\nNote ID: {note.id}")
                    print(f"Created: {note.created_at}")
                    print(f"Updated: {note.updated_at}")
                    print(f"Content:\n{note.text}")
                    print("-" * 80)
                
                print()
        
        print(f"\nTotal notes in database: {total_notes}")
        print("=" * 80)
        
    except Exception as e:
        print(f"Error: {e}")
    finally:
        db.close()

if __name__ == "__main__":
    view_all_notes()
