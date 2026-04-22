from fastapi import APIRouter, HTTPException, Depends
from backend.database import users_collection
from backend.models import UserRegister, UserLogin
from backend.database import db
from backend.auth_utils import hash_password, verify_password
from backend.jwt_utils import create_access_token
from backend.auth_dependency import get_current_user

router = APIRouter(prefix="/users", tags=["Users"])


@router.post("/register")
def register_user(user: UserRegister):

    if users_collection.find_one({"username": user.username}):
        raise HTTPException(status_code=400, detail="Username already exists")

    if user.role not in ["student", "teacher", "admin"]:
        raise HTTPException(status_code=400, detail="Invalid role")

    users_collection.insert_one({
        "username": user.username,
        "password": hash_password(user.password),
        "role": user.role
    })

    return {"message": "User registered successfully"}


@router.post("/login")
def login(user: UserLogin):
    db_user = users_collection.find_one({"username": user.username})

    if not db_user:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    if not verify_password(user.password, db_user["password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_access_token(db_user["username"], db_user["role"])
    return {"access_token": token, "token_type": "bearer"}



@router.get("/me")
def read_users_me(current_user=Depends(get_current_user)):
    return {"username": current_user["username"], "role": current_user["role"]}
