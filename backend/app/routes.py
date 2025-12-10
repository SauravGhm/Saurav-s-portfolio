
from fastapi import APIRouter

router = APIRouter()

@router.get("/research")
def research():
    return [
        {
            "id": 1,
            "title": "Motion Capture Driven Teleoperation",
            "status": "In Progress",
            "summary": "A real-time MoCap → IK → ROS2 teleoperation pipeline."
        },
        {
            "id": 2,
            "title": "AI-Enabled 4D BIM Scheduling",
            "status": "Under Review",
            "summary": "LLM-powered extraction and sequencing of construction activities."
        }
    ]
