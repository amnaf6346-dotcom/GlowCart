
from fastapi import FastAPI

from app.database.database import Base, engine
from app.models.user import User
from app.routers.auth import router as auth_router

Base.metadata.create_all(bind=engine)

app = FastAPI(title="GlowCart API")

app.include_router(auth_router)


@app.get("/")
def home():
    return {"message": "GlowCart API is running"}
