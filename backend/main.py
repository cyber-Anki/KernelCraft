from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

from . import models, schemas, database

models.Base.metadata.create_all(bind=database.engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "KernelCraft Backend Active"}

@app.get("/health")
def health_check():
    return {"status": "ok"}

# User Routes
@app.post("/users/", response_model=schemas.User)
def create_user(user: schemas.UserCreate, db: Session = Depends(database.get_db)):
    db_user = db.query(models.User).filter(models.User.username == user.username).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Username already registered")
    new_user = models.User(username=user.username)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@app.get("/users/{user_id}", response_model=schemas.User)
def read_user(user_id: int, db: Session = Depends(database.get_db)):
    db_user = db.query(models.User).filter(models.User.id == user_id).first()
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return db_user

# Concept Routes
@app.get("/concepts/", response_model=List[schemas.Concept])
def read_concepts(skip: int = 0, limit: int = 100, db: Session = Depends(database.get_db)):
    concepts = db.query(models.Concept).offset(skip).limit(limit).all()
    return concepts

@app.post("/concepts/seed")
def seed_concepts(db: Session = Depends(database.get_db)):
    # Simple seed for initial concepts
    concepts = [
        {"name": "FCFS", "description": "First-Come, First-Served scheduling.", "prerequisites": "None"},
        {"name": "Round Robin", "description": "Time slice based pre-emptive scheduling.", "prerequisites": "FCFS"},
        {"name": "SJF", "description": "Shortest Job First (non-preemptive).", "prerequisites": "FCFS"},
        {"name": "Priority", "description": "Priority based scheduling.", "prerequisites": "SJF"}
    ]
    
    for c in concepts:
        exists = db.query(models.Concept).filter(models.Concept.name == c["name"]).first()
        if not exists:
            new_concept = models.Concept(name=c["name"], description=c["description"], prerequisites=c["prerequisites"])
            db.add(new_concept)
    
    db.commit()
    return {"message": "Concepts seeded"}
