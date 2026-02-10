from pydantic import BaseModel
from typing import Optional
from uuid import UUID
from datetime import datetime

class TodoBase(BaseModel):
    title: str
    description: Optional[str] = None
    is_completed: bool = False

class TodoCreate(TodoBase):
    pass

class TodoUpdate(TodoBase):
    title: Optional[str] = None
    is_completed: Optional[bool] = None

class TodoResponse(TodoBase):
    id: UUID
    owner_id: UUID
    created_at: datetime

    class Config:
        from_attributes = True
