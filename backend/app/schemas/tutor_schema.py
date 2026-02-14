from pydantic import BaseModel, Field, EmailStr
from datetime import datetime
from typing import List, Optional

class TutorRegistration(BaseModel):
    full_name: str
    qualification: str
    experience_years: str
    subjects: List[str]
    service_area: str
    availability: str
    expected_fee: float
    contact_number: str
    whatsapp_number: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

class TutorDB(TutorRegistration):
    id: Optional[str] = Field(default=None, alias="_id")
