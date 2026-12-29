
from sqlalchemy import Column, Integer, String, Float, Text
from app.database.database import Base


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False)
    description = Column(Text, nullable=False)
    price = Column(Float, nullable=False)
    category = Column(String(100), nullable=False)
    image = Column(String(500), nullable=True)
    stock = Column(Integer, default=0)
    rating = Column(Float, default=0.0)
