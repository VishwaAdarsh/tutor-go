from pydantic import BaseModel, Field, EmailStr
from datetime import datetime
from typing import Optional

class StudentRequest(BaseModel):
    parent_name: str
    student_name: str
    class_level: str
    board: str
    subject: str
    location: str
    preferred_time: str
    budget: str
    contact_number: str
    whatsapp_number: Optional[str] = None
    notes: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

class StudentDB(StudentRequest):
    id: Optional[str] = Field(default=None, alias="_id")
