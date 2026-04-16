from pydantic import BaseModel

# -------- SIGNUP --------
class UserCreate(BaseModel):
    firstName: str
    lastName: str
    email: str
    phone: str
    password: str


# -------- LOGIN --------
class UserLogin(BaseModel):
    email: str
    password: str


# -------- UPDATE --------
class UserUpdate(BaseModel):
    firstName: str | None = None
    lastName: str | None = None
    email: str | None = None
    phone: str | None = None
    password: str | None = None


# -------- RESPONSE --------
class UserResponse(BaseModel):
    id: int
    first_name: str
    last_name: str
    email: str
    mobile: str

    class Config:
        from_attributes = True