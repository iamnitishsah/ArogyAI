from datetime import datetime
from app.core.database import db
from app.core.security import hash_password, verify_password
from app.models.auth import User, Login
from app.core.jwt import create_access_token, create_refresh_token


users = db.users


async def register_user(payload: User):
    now = datetime.utcnow()
    email = payload.email.strip().lower()
    await users.create_index("email", unique=True)

    if not email.endswith("@gmail.com"):
        return False, {"message": "Email address must end with @gmail.com"}

    encrypted = hash_password(payload.password)

    doc = {
        "name": payload.name,
        "age": payload.age,
        "gender": payload.gender.lower(),
        # "role": payload.role,
        "phone": payload.phone,
        "email": email,
        "password": encrypted,
        "created_at": now,
    }

    try:
        user = await users.insert_one(doc)
        return True, str(user.inserted_id)
    except Exception as e:
        return False, str(e)


async def login_user(payload: Login):
    now = datetime.utcnow()

    email = payload.email.strip().lower()
    password = payload.password

    user = await users.find_one({"email": email})

    if not user:
        return False, {"message": "User does not exist"}

    if not verify_password(password, user["password"]):
        return False, {"message": "Incorrect password"}

    user_id = user["_id"]

    access = create_access_token(str(user_id))
    refresh = create_refresh_token(str(user_id))

    await users.update_one(
        {"_id": user_id},
        {"$set": {
            "last_login": now,
            "updated_on": now,
        }}
    )

    user.pop("password", None)
    user["_id"] = str(user["_id"])

    response = {
        "user_id": user["_id"],
        "access": access,
        "refresh": refresh,
        "user": user
    }

    return True, response