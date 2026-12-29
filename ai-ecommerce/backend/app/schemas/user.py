
from pydantic import BaseModel, Field, EmailStr


# User Registration Schema
class UserCreate(BaseModel):
    full_name: str = Field(
        min_length=2,
        max_length=100
    )

    email: EmailStr

    password: str = Field(
        min_length=8,
        max_length=72
    )


# User Response Schema
class UserResponse(BaseModel):
    id: int
    full_name: str
    email: EmailStr

    class Config:
        from_attributes = True


# User Login Schema
class UserLogin(BaseModel):
    email: EmailStr

    password: str
