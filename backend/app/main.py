from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.database import db
from app.routes import student_routes, tutor_routes

app = FastAPI()

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # frontend Vite port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Database connection events
@app.on_event("startup")
async def startup_db_client():
    db.connect()

@app.on_event("shutdown")
async def shutdown_db_client():
    db.disconnect()

# Include routers
app.include_router(student_routes.router, prefix="/api/student-request", tags=["Student Requests"])
app.include_router(tutor_routes.router, prefix="/api/tutor-registration", tags=["Tutor Registrations"])

@app.get("/api/health")
async def health_check():
    return {"status": "Server running"}

@app.get("/")
async def root():
    return {"message": "HomeTutor Connect API is running"}
