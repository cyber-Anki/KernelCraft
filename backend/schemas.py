from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class MasteryBase(BaseModel):
    score: float
    status: str

class MasteryCreate(MasteryBase):
    user_id: int
    concept_id: int

class Mastery(MasteryBase):
    id: int
    concept_id: int
    last_practiced: datetime

    class Config:
        from_attributes = True

class ConceptBase(BaseModel):
    name: str
    description: str

class Concept(ConceptBase):
    id: int
    mastery_records: List[Mastery] = []

    class Config:
        from_attributes = True

class UserBase(BaseModel):
    username: str

class UserCreate(UserBase):
    pass

class User(UserBase):
    id: int
    created_at: datetime
    mastery_records: List[Mastery] = []

    class Config:
        from_attributes = True
