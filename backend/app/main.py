from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Chronos API", version="1.0.0")

# CORS Setup
origins = [
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

from app.api.v1.endpoints import auth, todos
from app.db.base import Base
from app.db.session import engine

# Create Tables (Simple approach for MVP Phase 0-1)
Base.metadata.create_all(bind=engine)

app.include_router(auth.router, prefix="/api/v1/auth", tags=["auth"])
app.include_router(todos.router, prefix="/api/v1/todos", tags=["todos"])

@app.get("/")
def read_root():
    return {"message": "Hello from Chronos Backend"}
