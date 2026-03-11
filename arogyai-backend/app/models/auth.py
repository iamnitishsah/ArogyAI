from pydantic import BaseModel, EmailStr


class User(BaseModel):
    name: str
    age: str
    gender: str
    # role: str
    phone: str
    email: EmailStr
    password: str

class Login(BaseModel):
    email: EmailStr
    password: str