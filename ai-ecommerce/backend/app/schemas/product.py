
from pydantic import BaseModel, Field
from typing import Optional


# Data received when creating a product
class ProductCreate(BaseModel):
    name: str = Field(min_length=2, max_length=150)

    description: str = Field(min_length=5)

    price: float = Field(gt=0)

    category: str = Field(min_length=2, max_length=100)

    image_url: Optional[str] = None

    stock: int = Field(ge=0)


# Data received when updating a product
class ProductUpdate(BaseModel):
    name: Optional[str] = Field(default=None, min_length=2, max_length=150)

    description: Optional[str] = Field(default=None, min_length=5)

    price: Optional[float] = Field(default=None, gt=0)

    category: Optional[str] = Field(default=None, min_length=2, max_length=100)

    image_url: Optional[str] = None

    stock: Optional[int] = Field(default=None, ge=0)


# Data returned to frontend
class ProductResponse(BaseModel):
    id: int
    name: str
    description: str
    price: float
    category: str
    image_url: Optional[str] = None
    stock: int

    class Config:
        from_attributes = True
