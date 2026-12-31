
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.database import Base, engine

from app.models.user import User
from app.models.product import Product

from app.routers.auth import router as auth_router
from app.routers.users import router as users_router
from app.routers.products import router as products_router


# Create database tables
Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="GlowCart API",
    description="AI Powered E-Commerce Website API",
    version="1.0.0"
)


# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Register API routers
app.include_router(auth_router)
app.include_router(users_router)
app.include_router(products_router)


@app.get("/")
def home():
    return {
        "message": "GlowCart API is running"
    }
