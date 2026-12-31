
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.user import User
from app.schemas.user import UserResponse
from app.core.security import get_current_user, get_current_admin


router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


# 1. Get logged-in user's profile
@router.get("/me", response_model=UserResponse)
def get_my_profile(
    current_user: User = Depends(get_current_user)
):
    return current_user


# 2. Admin-only: View all registered users
@router.get("/admin/all", response_model=list[UserResponse])
def get_all_users(
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin)
):
    users = db.query(User).all()
    return users


# 3. Admin-only: Dashboard statistics
@router.get("/admin/dashboard")
def get_admin_dashboard(
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin)
):
    total_users = db.query(User).count()

    total_admins = db.query(User).filter(
        User.role == "admin"
    ).count()

    total_customers = db.query(User).filter(
        User.role == "user"
    ).count()

    return {
        "total_users": total_users,
        "total_admins": total_admins,
        "total_customers": total_customers
    }


# 4. Admin-only: View individual user
@router.get("/admin/{user_id}", response_model=UserResponse)
def get_user_by_id(
    user_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin)
):
    user = db.query(User).filter(
        User.id == user_id
    ).first()

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    return user


# 5. Admin-only: Delete a user
@router.delete("/admin/{user_id}")
def delete_user(
    user_id: int,
    db: Session = Depends(get_db),
    admin: User = Depends(get_current_admin)
):
    # Prevent admin from deleting their own account
    if admin.id == user_id:
        raise HTTPException(
            status_code=400,
            detail="Admin cannot delete their own account"
        )

    user = db.query(User).filter(
        User.id == user_id
    ).first()

    if user is None:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    db.delete(user)
    db.commit()

    return {
        "message": "User deleted successfully"
    }
