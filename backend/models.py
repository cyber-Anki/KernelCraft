from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from .database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    mastery_records = relationship("Mastery", back_populates="user")

class Concept(Base):
    __tablename__ = "concepts"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True) # e.g., "FCFS", "Round Robin"
    description = Column(String)
    prerequisites = Column(String) # JSON string or specific format for prereqs
    
    mastery_records = relationship("Mastery", back_populates="concept")

class Mastery(Base):
    __tablename__ = "mastery_records"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    concept_id = Column(Integer, ForeignKey("concepts.id"))
    score = Column(Float, default=0.0) # 0 to 100
    status = Column(String, default="LOCKED") # LOCKED, UNLOCKED, MASTERED
    last_practiced = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="mastery_records")
    concept = relationship("Concept", back_populates="mastery_records")
