from pydantic import BaseModel, EmailStr


class User(BaseModel):
    name: str
    age: int
    gender: str
    # role: str
    phone: str
    email: EmailStr
    password: str

class Login(BaseModel):
    email: EmailStr
    password: str