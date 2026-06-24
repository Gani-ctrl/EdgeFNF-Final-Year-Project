from fastapi import APIRouter, HTTPException
from app.services.db import users_collection
from passlib.hash import bcrypt

router = APIRouter()

# 🔥 SIGNUP
@router.post("/signup")
def signup(user: dict):
    existing = users_collection.find_one({"email": user["email"]})
    if existing:
        raise HTTPException(status_code=400, detail="User already exists")

    hashed_password = bcrypt.hash(user["password"])

    user_data = {
        "name": user["firstName"] + " " + user["lastName"],
        "email": user["email"],
        "mobile": user["mobile"],
        "password": hashed_password,
        "role": user.get("role", "user"),
        "adminId": user.get("adminId", "")
    }

    users_collection.insert_one(user_data)

    return {"message": "Signup successful"}


# 🔥 LOGIN
@router.post("/login")
def login(user: dict):
    db_user = users_collection.find_one({
        "$or": [
            {"email": user.get("email")},
            {"adminId": user.get("adminId")}
        ]
    })

    if not db_user:
        raise HTTPException(status_code=400, detail="User not found")

    if not bcrypt.verify(user["password"], db_user["password"]):
        raise HTTPException(status_code=400, detail="Invalid password")

    return {
        "message": "Login success",
        "name": db_user["name"],
        "role": db_user["role"]
    }