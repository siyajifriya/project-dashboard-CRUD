from fastapi import FastAPI

app = FastAPI()

tasks = [
    {"id": 1, "title": "Design UI", "status": "todo"},
    {"id": 2, "title": "Build API", "status": "inprogress"}
]

@app.get("/")
def home():
    return {"message": "Hello from FastAPI"}

@app.get("/tasks")
def get_tasks():
    return tasks