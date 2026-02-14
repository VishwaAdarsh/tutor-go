import requests
import json

BASE_URL = "http://localhost:8000/api"

def test_student_request():
    payload = {
        "parent_name": "Test Parent",
        "student_name": "Test Student",
        "class_level": "10",
        "board": "CBSE",
        "subject": "Maths",
        "location": "Test Location",
        "preferred_time": "Evening",
        "budget": "500-1000",
        "contact_number": "1234567890",
        "whatsapp_number": "0987654321",
        "notes": "Test notes"
    }
    try:
        response = requests.post(f"{BASE_URL}/student-request/", json=payload)
        print(f"Student Request: {response.status_code}")
        print(response.json())
    except Exception as e:
        print(f"Student Request Failed: {e}")

def test_tutor_registration():
    payload = {
        "full_name": "Test Tutor",
        "qualification": "B.Tech",
        "experience_years": "2-5 Years",
        "subjects": ["Maths", "Science"],
        "service_area": "Test Area",
        "availability": "Evening",
        "expected_fee": 500.0,
        "contact_number": "1122334455",
        "whatsapp_number": "5544332211"
    }
    try:
        response = requests.post(f"{BASE_URL}/tutor-registration/", json=payload)
        print(f"Tutor Registration: {response.status_code}")
        print(response.json())
    except Exception as e:
        print(f"Tutor Registration Failed: {e}")

if __name__ == "__main__":
    test_student_request()
    test_tutor_registration()
