from typing import List, Any
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from uuid import UUID

from app.api import deps
from app.db.session import get_db
from app.models.todo import Todo
from app.models.user import User
from app.schemas.todo import TodoCreate, TodoUpdate, TodoResponse

router = APIRouter()

@router.get("/", response_model=List[TodoResponse])
def read_todos(
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(deps.get_current_user)
) -> Any:
    todos = (
        db.query(Todo)
        .filter(Todo.owner_id == current_user.id)
        .offset(skip)
        .limit(limit)
        .all()
    )
    return todos

@router.post("/", response_model=TodoResponse)
def create_todo(
    todo_in: TodoCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_user)
) -> Any:
    todo = Todo(
        title=todo_in.title,
        description=todo_in.description,
        is_completed=todo_in.is_completed,
        owner_id=current_user.id
    )
    db.add(todo)
    db.commit()
    db.refresh(todo)
    return todo

@router.put("/{todo_id}", response_model=TodoResponse)
def update_todo(
    todo_id: UUID,
    todo_in: TodoUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_user)
) -> Any:
    todo = db.query(Todo).filter(Todo.id == todo_id, Todo.owner_id == current_user.id).first()
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    
    update_data = todo_in.items(exclude_unset=True) if hasattr(todo_in, "dict") else todo_in.model_dump(exclude_unset=True)
    # Pydantic v2 uses model_dump, v1 uses dict(). Providing v2 compat.
    
    # Simple dict iteration for Pydantic v1/v2 compat manually if needed, but model_dump is standard v2
    # Let's assume Pydantic v2 from requirements, or stick to dict() for v1.
    # checking requirements.txt... pydantic-settings>=2.1.0 implies Pydantic v2.
    
    todo_data = todo_in.model_dump(exclude_unset=True)
    for field, value in todo_data.items():
        setattr(todo, field, value)
    
    db.add(todo)
    db.commit()
    db.refresh(todo)
    return todo

@router.delete("/{todo_id}", response_model=TodoResponse)
def delete_todo(
    todo_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_user)
) -> Any:
    todo = db.query(Todo).filter(Todo.id == todo_id, Todo.owner_id == current_user.id).first()
    if not todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    
    db.delete(todo)
    db.commit()
    return todo
