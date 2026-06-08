from datetime import datetime

from sqlalchemy import Boolean, DateTime, Float, Integer, String
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


class User(Base):
    __tablename__ = "users"

    id: Mapped[str] = mapped_column(String, primary_key=True)
    email: Mapped[str] = mapped_column(String, unique=True, index=True)
    name: Mapped[str] = mapped_column(String)
    role: Mapped[str] = mapped_column(String)
    password_hash: Mapped[str | None] = mapped_column(String, nullable=True)
    is_demo: Mapped[bool] = mapped_column(Boolean, default=False)


class Pass(Base):
    __tablename__ = "passes"

    id: Mapped[str] = mapped_column(String, primary_key=True)
    user_id: Mapped[str] = mapped_column(String, index=True, default="u-client-1")
    type_key: Mapped[str] = mapped_column(String)
    status: Mapped[str] = mapped_column(String)
    valid_until: Mapped[str] = mapped_column(String)
    purchase_date: Mapped[str] = mapped_column(String)
    rides_used: Mapped[int] = mapped_column(Integer, default=0)


class PassProduct(Base):
    __tablename__ = "pass_products"

    id: Mapped[str] = mapped_column(String, primary_key=True)
    product_key: Mapped[str] = mapped_column(String, unique=True)
    price: Mapped[float] = mapped_column(Float)
    popular: Mapped[bool] = mapped_column(Boolean, default=False)


class Transaction(Base):
    __tablename__ = "transactions"

    id: Mapped[str] = mapped_column(String, primary_key=True)
    user_id: Mapped[str] = mapped_column(String, index=True, default="u-client-1")
    date: Mapped[str] = mapped_column(String)
    time: Mapped[str] = mapped_column(String)
    type: Mapped[str] = mapped_column(String)
    detail_key: Mapped[str] = mapped_column(String)
    amount: Mapped[float | None] = mapped_column(Float, nullable=True)
    status: Mapped[str] = mapped_column(String, default="completed")


class Ride(Base):
    __tablename__ = "rides"

    id: Mapped[str] = mapped_column(String, primary_key=True)
    name_key: Mapped[str] = mapped_column(String)
    type_key: Mapped[str] = mapped_column(String)
    status: Mapped[str] = mapped_column(String)
    open_time: Mapped[str | None] = mapped_column(String, nullable=True)
    close_time: Mapped[str | None] = mapped_column(String, nullable=True)
    wait_time: Mapped[str | None] = mapped_column(String, nullable=True)
    capacity: Mapped[str] = mapped_column(String)


class Notification(Base):
    __tablename__ = "notifications"

    id: Mapped[str] = mapped_column(String, primary_key=True)
    user_id: Mapped[str] = mapped_column(String, index=True)
    kind: Mapped[str] = mapped_column(String)
    pass_id: Mapped[str] = mapped_column(String)
    type_key: Mapped[str] = mapped_column(String)
    valid_from: Mapped[str] = mapped_column(String)
    valid_until: Mapped[str] = mapped_column(String)
    read: Mapped[bool] = mapped_column(Boolean, default=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)


class AppSetting(Base):
    __tablename__ = "app_settings"

    key: Mapped[str] = mapped_column(String, primary_key=True)
    value: Mapped[str] = mapped_column(String)
