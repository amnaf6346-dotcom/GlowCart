
from app.database.database import SessionLocal
from app.models.user import User
from app.core.security import hash_password

db = SessionLocal()

try:
    email = "admin@glowcart.com"

    existing_admin = db.query(User).filter(
        User.email == email
    ).first()

    if existing_admin:
        print("Admin account already exists.")

    else:
        admin = User(
            full_name="GlowCart Admin",
            email=email,
            hashed_password=hash_password("ChangeThisPassword123!"),
            role="admin"
        )

        db.add(admin)
        db.commit()

        print("Admin account created successfully.")

finally:
    db.close()
