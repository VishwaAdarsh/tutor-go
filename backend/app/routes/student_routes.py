from fastapi import APIRouter, HTTPException, status
from app.schemas.student_schema import StudentRequest
from app.database import db
from datetime import datetime

router = APIRouter()
@router.post("/", status_code=status.HTTP_201_CREATED)
async def create_student_request(student: StudentRequest):
    try:
        student_dict = student.model_dump()
        new_student = await db.get_db().student_requests.insert_one(student_dict)
        return {
            "id": str(new_student.inserted_id),
            "message": "Student request created successfully"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
