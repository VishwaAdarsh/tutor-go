from fastapi import APIRouter, HTTPException, status
from app.schemas.tutor_schema import TutorRegistration
from app.database import db
from datetime import datetime

router = APIRouter()

@router.post("/", status_code=status.HTTP_201_CREATED)
async def create_tutor_registration(tutor: TutorRegistration):
    try:
        tutor_dict = tutor.dict()
        # Ensure date is stored as datetime
        if isinstance(tutor_dict['created_at'], str):
            tutor_dict['created_at'] = datetime.fromisoformat(tutor_dict['created_at'])
            
        new_tutor = await db.get_db().tutor_registrations.insert_one(tutor_dict)
        return {"id": str(new_tutor.inserted_id), "message": "Tutor registration created successfully"}
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))
