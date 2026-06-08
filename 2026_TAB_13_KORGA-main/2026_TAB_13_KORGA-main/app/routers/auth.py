from fastapi import APIRouter, HTTPException

from app import store
from app.schemas import (
    LoginRequest,
    QuickLoginRequest,
    RegisterRequest,
    RegisterResponse,
    UserOut,
)

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.post("/login", response_model=UserOut)
def login(payload: LoginRequest) -> UserOut:
    user = store.authenticate(payload.email, payload.password)
    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    return UserOut(**user)


@router.post("/quick-login", response_model=UserOut)
def quick_login(payload: QuickLoginRequest) -> UserOut:
    user = store.quick_login_role(payload.role)
    if not user:
        raise HTTPException(status_code=400, detail="Invalid role")
    return UserOut(**user)


@router.post("/register", response_model=RegisterResponse)
def register(payload: RegisterRequest) -> RegisterResponse:
    user, error = store.register_user(
        payload.fullName,
        str(payload.email),
        payload.password,
        payload.confirmPassword,
    )
    if error:
        return RegisterResponse(ok=False, error=error)
    return RegisterResponse(ok=True, user=UserOut(**user))
