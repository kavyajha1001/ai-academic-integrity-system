from fastapi import APIRouter, Depends, HTTPException
from backend.models import AssignmentCreate, AssignmentSubmit
from backend.database import db
from backend.auth_dependency import require_role, get_current_user
from bson import ObjectId
from datetime import datetime

router = APIRouter(prefix="/assignments", tags=["Assignments"])


@router.post("/create")
def create_assignment(data: AssignmentCreate, current_user=Depends(require_role("teacher"))):

    db.assignments.insert_one({
        "title": data.title,
        "description": data.description,
        "teacher": current_user["username"],
        "submissions": [],
        "created_at": datetime.utcnow()
    })

    return {"message": "Assignment created"}


@router.post("/submit")
def submit_assignment(data: AssignmentSubmit,current_user=Depends(require_role("student"))):

    assignment = db.assignments.find_one({"_id": ObjectId(data.assignment_id)})

    if not assignment:
        raise HTTPException(status_code=404, detail="Assignment not found")

    db.assignments.update_one(
        {"_id": ObjectId(data.assignment_id)},
        {
            "$push": {
                "submissions": {
                    "student": current_user["username"],
                    "content": data.content,
                    "submitted_at": datetime.utcnow(),
                    "plagiarism_score": None
                }
            }
        }
    )

    return {"message": "Assignment submitted"}
@router.get("/all")
def get_assignments(user=Depends(require_role("student"))):

    assignments = list(db.assignments.find())

    for a in assignments:
        a["_id"] = str(a["_id"])

    return assignments