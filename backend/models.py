from pydantic import BaseModel

class UserRegister(BaseModel):
    username: str
    password: str
    role: str

class UserLogin(BaseModel):
    username: str
    password: str

class AssignmentCreate(BaseModel):
    title: str
    description: str

class AssignmentSubmit(BaseModel):
    assignment_id: str
    content: str

class MaterialCreate(BaseModel):
    title: str
    content: str