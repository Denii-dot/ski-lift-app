from typing import Literal, Optional

from pydantic import BaseModel, EmailStr, Field

UserRole = Literal["client", "employee", "manager", "guest"]
PassStatus = Literal["active", "expired", "lost"]
RideStatus = Literal["operational", "maintenance", "closed"]
TransactionType = Literal["purchase", "ride", "refund"]


class UserOut(BaseModel):
    id: str
    email: str
    name: str
    role: UserRole


class LoginRequest(BaseModel):
    email: str
    password: str


class QuickLoginRequest(BaseModel):
    role: UserRole


class RegisterRequest(BaseModel):
    fullName: str = Field(min_length=1)
    email: EmailStr
    password: str = Field(min_length=4)
    confirmPassword: str = Field(min_length=4)


class RegisterResponse(BaseModel):
    ok: bool
    user: Optional[UserOut] = None
    error: Optional[str] = None


class PassOut(BaseModel):
    id: str
    typeKey: str
    status: PassStatus
    validUntil: str
    purchaseDate: str
    ridesUsed: int


class PassProductOut(BaseModel):
    id: str
    productKey: str
    price: float
    popular: bool = False


class TransactionOut(BaseModel):
    id: str
    date: str
    time: str
    type: TransactionType
    detailKey: str
    amount: Optional[float] = None
    status: Literal["completed"] = "completed"


class RideOut(BaseModel):
    id: str
    nameKey: str
    typeKey: str
    status: RideStatus
    openTime: Optional[str] = None
    closeTime: Optional[str] = None
    waitTime: Optional[str] = None
    capacity: str


class DashboardStatsOut(BaseModel):
    activePasses: int
    totalSpent: float
    ridesThisMonth: int
    operationalRides: int


class TransactionSummaryOut(BaseModel):
    totalTransactions: int
    totalSpent: float
    ridesTaken: int


class RideStatusSummaryOut(BaseModel):
    operational: int
    maintenance: int
    closed: int


class DashboardOut(BaseModel):
    stats: DashboardStatsOut
    passes: list[PassOut]
    recentTransactions: list[TransactionOut]
    activePass: Optional[PassOut] = None


class PurchaseRequest(BaseModel):
    productKey: str


class ReportLostRequest(BaseModel):
    passId: str
    reason: str = ""


class NotificationOut(BaseModel):
    id: str
    kind: Literal["pass_purchased", "pass_lost"]
    passId: str
    typeKey: str
    validFrom: str
    validUntil: str
    read: bool
    createdAt: str


class NotificationSummaryOut(BaseModel):
    unreadCount: int
    items: list[NotificationOut]
