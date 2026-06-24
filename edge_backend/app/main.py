from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from pymongo import MongoClient
from passlib.hash import bcrypt
import torch
import os

from transformers import AutoTokenizer, AutoModelForSequenceClassification

app = FastAPI(title="EdgeFNF Backend 🚀")

# =========================
# MongoDB
# =========================
client = MongoClient(
    "mongodb+srv://ganesh:ganesh123@edgefnf.ley4czh.mongodb.net/edgefnf_db?retryWrites=true&w=majority"
)

db = client["edgefnf_db"]
users_collection = db["users"]
logs_collection = db["logs"]

# =========================
# CORS
# =========================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =========================
# LOAD MODEL
# =========================
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "models", "tinybert_model")

tokenizer = AutoTokenizer.from_pretrained(MODEL_PATH, local_files_only=True)
model = AutoModelForSequenceClassification.from_pretrained(MODEL_PATH, local_files_only=True)
model.eval()

# =========================
# MODELS
# =========================
class SignupRequest(BaseModel):
    firstName: str
    lastName: str
    email: str | None = None
    mobile: str
    password: str
    role: str
    adminId: str | None = None
    address: str | None = None
    city: str | None = None
    state: str | None = None
    pincode: str | None = None


class LoginRequest(BaseModel):
    email: str | None = None
    adminId: str | None = None
    password: str


class TextRequest(BaseModel):
    text: str


@app.get("/")
def root():
    return {"status": "Backend running ✅"}

# =========================
# SIGNUP
# =========================
@app.post("/signup")
def signup(user: SignupRequest):

    if user.role == "admin":
        existing = users_collection.find_one({"adminId": user.adminId})
    else:
        existing = users_collection.find_one({"email": user.email})

    if existing:
        raise HTTPException(status_code=400, detail="User already exists")

    hashed_password = bcrypt.hash(user.password)

    new_user = {
        "name": f"{user.firstName} {user.lastName}",
        "email": user.email,
        "mobile": user.mobile,
        "password": hashed_password,
        "role": user.role,
        "address": user.address,
        "city": user.city,
        "state": user.state,
        "pincode": user.pincode
    }

    if user.role == "admin":
        new_user["adminId"] = user.adminId

    users_collection.insert_one(new_user)

    return {"message": "Signup successful"}

# =========================
# LOGIN (🔥 FIXED ONLY THIS)
# =========================
@app.post("/login")
def login(user: LoginRequest):

    # 🔥 FIX: separate handling
    if user.adminId:
        db_user = users_collection.find_one({"adminId": user.adminId})
    elif user.email:
        db_user = users_collection.find_one({"email": user.email})
    else:
        raise HTTPException(status_code=400, detail="Invalid login data")

    if not db_user:
        raise HTTPException(status_code=400, detail="User not found")

    if not bcrypt.verify(user.password, db_user["password"]):
        raise HTTPException(status_code=400, detail="Invalid password")

    return {
        "name": db_user["name"],
        "email": db_user.get("email"),
        "mobile": db_user.get("mobile"),
        "role": db_user["role"]
    }

# =========================
# PREDICT
# =========================
def predict_model(text):
    inputs = tokenizer(
        text,
        return_tensors="pt",
        truncation=True,
        padding=True,
        max_length=256
    )

    with torch.no_grad():
        outputs = model(**inputs)

    probs = torch.softmax(outputs.logits, dim=1)

    pred = torch.argmax(probs).item()
    confidence = torch.max(probs).item()

    return pred, confidence


@app.post("/predict")
def predict(request: TextRequest):

    text = request.text.strip()

    if not text:
        raise HTTPException(status_code=400, detail="Empty text")

    pred, confidence = predict_model(text)

    label = "UNCERTAIN" if confidence < 0.55 else ("REAL" if pred == 1 else "FAKE")

    logs_collection.insert_one({
        "text": text,
        "label": label,
        "confidence": float(confidence)
    })

    return {
        "label": label,
        "confidence": round(confidence, 4),
        "important_tokens": list(set(text.split()[:8])),
        "model": "TinyBERT"
    }

# =========================
# ADMIN STATS
# =========================
@app.get("/admin/users")
def get_users():

    users = list(users_collection.find({}, {"_id": 0, "name": 1}))

    return users
@app.get("/admin/stats")
def get_stats():

    total_users = users_collection.count_documents({})
    total_logs = logs_collection.count_documents({})

    fake_count = logs_collection.count_documents({"label": "FAKE"})
    real_count = logs_collection.count_documents({"label": "REAL"})

    # last 5 logs
    logs = list(logs_collection.find().sort("_id", -1))

    return {
        "users": total_users,
        "devices": 3,
        "updates": total_logs,
        "accuracy": round((real_count / total_logs) * 100, 2) if total_logs else 0,
        "logs": [{"text": l["text"], "result": l["label"]} for l in logs],
        "fake": fake_count,
        "real": real_count
    }

# =========================
# UPDATE PROFILE
# =========================
class UpdateProfileRequest(BaseModel):
    email: str
    name: str
    newEmail: str | None = None
    profilePic: str | None = None

@app.post("/update-profile")
def update_profile(data: UpdateProfileRequest):

    user = users_collection.find_one({"email": data.email})

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    users_collection.update_one(
        {"email": data.email},
        {
            "$set": {
                "name": data.name,
                "email": data.newEmail or data.email,
                "profilePic": data.profilePic
            }
        }
    )

    return {"message": "Profile updated"}

# =========================
# CHANGE PASSWORD
# =========================
class ChangePasswordRequest(BaseModel):
    email: str
    password: str

@app.post("/change-password")
def change_password(data: ChangePasswordRequest):

    user = users_collection.find_one({"email": data.email})

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    hashed_password = bcrypt.hash(data.password)

    users_collection.update_one(
        {"email": data.email},
        {"$set": {"password": hashed_password}}
    )

    return {"message": "Password updated"}

