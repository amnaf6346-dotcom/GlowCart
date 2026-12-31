
from sqlalchemy.orm import Session

from app.models.product import Product
from app.schemas.product import ProductCreate, ProductUpdate


# 1. Create a new product
def create_product(db: Session, product_data: ProductCreate):

    new_product = Product(
        name=product_data.name,
        description=product_data.description,
        price=product_data.price,
        category=product_data.category,
        image_url=product_data.image_url,
        stock=product_data.stock
    )

    db.add(new_product)
    db.commit()
    db.refresh(new_product)

    return new_product


# 2. Get all products
def get_all_products(db: Session):

    return db.query(Product).all()


# 3. Get product by ID
def get_product_by_id(db: Session, product_id: int):

    return db.query(Product).filter(
        Product.id == product_id
    ).first()


# 4. Update product
def update_product(
    db: Session,
    product_id: int,
    product_data: ProductUpdate
):

    product = get_product_by_id(db, product_id)

    if product is None:
        return None

    update_data = product_data.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(product, key, value)

    db.commit()
    db.refresh(product)

    return product


# 5. Delete product
def delete_product(db: Session, product_id: int):

    product = get_product_by_id(db, product_id)

    if product is None:
        return None

    db.delete(product)
    db.commit()

    return product
