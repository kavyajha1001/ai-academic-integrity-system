from fastapi import APIRouter, Depends, HTTPException
from backend.models import MaterialCreate
from backend.database import db
from backend.auth_dependency import require_roles
from bson import ObjectId
from datetime import datetime

router = APIRouter(prefix="/materials", tags=["Course Materials"])


@router.post("/create")
def create_material(data: MaterialCreate, current_user=Depends(require_roles("teacher", "admin"))):
    """Teacher or admin creates course material."""
    db.materials.insert_one({
        "title": data.title,
        "content": data.content,
        "created_by": current_user["username"],
        "created_at": datetime.utcnow(),
    })
    return {"message": "Course material created successfully"}


@router.get("/all")
def get_materials(current_user=Depends(require_roles("student", "teacher", "admin"))):
    """Students, teachers, and admins can list all course materials."""
    materials = list(db.materials.find().sort("created_at", -1))
    for m in materials:
        m["_id"] = str(m["_id"])
    return materials


@router.get("/{material_id}")
def get_material(material_id: str, current_user=Depends(require_roles("student", "teacher", "admin"))):
    """Students, teachers, and admins can access a specific course material."""
    try:
        material = db.materials.find_one({"_id": ObjectId(material_id)})
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid material ID")
    if not material:
        raise HTTPException(status_code=404, detail="Material not found")
    material["_id"] = str(material["_id"])
    return material
