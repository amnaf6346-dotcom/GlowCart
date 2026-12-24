from fastapi import FastAPI

app = FastAPI(title="AI E-Commerce API")


@app.get("/")
def home():
    return {"message": "AI E-Commerce API is running"}