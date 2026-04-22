from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.routes.users import router as user_router
from backend.routes.assignments import router as assignment_router
from backend.routes.ai import router as ai_router
from backend.routes.materials import router as materials_router

app = FastAPI(title="AI Academic Integrity System")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(user_router)
app.include_router(ai_router)
app.include_router(assignment_router)
app.include_router(materials_router)

