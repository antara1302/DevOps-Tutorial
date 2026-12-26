
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from config import settings

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

todos = ["learn docker", "learn fastapi", "learn python"]


class TodoCreate(BaseModel):
    todo: str


@app.get("/")
def home():
    return {"message": "Todo API is running"}


@app.get("/todos")
def get_todos():
    return {"todos": todos}


@app.post("/todos")
def add_todo(data: TodoCreate):
    todos.append(data.todo)
    return {"message": "Todo added successfully", "todos": todos}


@app.get("/todos/{index}")
def get_todo(index: int):
    if index < 0 or index >= len(todos):
        raise HTTPException(status_code=404, detail="Todo not found")
    return {"todo": todos[index]}


@app.put("/todos/{index}")
def update_todo(index: int, data: TodoCreate):
    if index < 0 or index >= len(todos):
        raise HTTPException(status_code=404, detail="Todo not found")

    todos[index] = data.todo
    return {"message": "Todo updated successfully", "todos": todos}


@app.delete("/todos/{index}")
def delete_todo(index: int):
    if index < 0 or index >= len(todos):
        raise HTTPException(status_code=404, detail="Todo not found")

    todos.pop(index)
    return {"message": "Todo deleted successfully"}
