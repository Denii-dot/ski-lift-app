from __future__ import annotations

from datetime import datetime, timedelta

from sqlalchemy.orm import Session

from app.models import AppSetting, Pass, PassProduct, Ride, Transaction, User

SCHEDULE_DATE = "Sunday, May 10, 2026"

PRODUCT_TO_TYPE_KEY = {
    "singleDay": "singleDay",
    "threeDay": "multiDay",
    "season": "season",
    "vipMonthly": "season",
}

PRODUCT_DETAIL_KEYS = {
    "singleDay": "singleDayPass",
    "threeDay": "multiDayPass",
    "season": "seasonPass",
    "vipMonthly": "seasonPass",
}

DEMO_USERS: list[dict[str, str | bool]] = [
    {
        "id": "u-client-1",
        "email": "client@demo.skilift.pl",
        "name": "John Smith",
        "role": "client",
        "password_hash": None,
        "is_demo": True,
    },
    {
        "id": "u-employee-1",
        "email": "employee@demo.skilift.pl",
        "name": "Anna Nowak",
        "role": "employee",
        "password_hash": None,
        "is_demo": True,
    },
    {
        "id": "u-manager-1",
        "email": "manager@demo.skilift.pl",
        "name": "Piotr Wiśniewski",
        "role": "manager",
        "password_hash": None,
        "is_demo": True,
    },
    {
        "id": "u-guest-1",
        "email": "guest@demo.skilift.pl",
        "name": "Gość",
        "role": "guest",
        "password_hash": None,
        "is_demo": True,
    },
]

PASSES: list[dict] = [
    {
        "id": "P001",
        "user_id": "u-client-1",
        "type_key": "season",
        "status": "active",
        "valid_until": "31.10.2026",
        "purchase_date": "1.04.2026",
        "rides_used": 47,
    },
    {
        "id": "P002",
        "user_id": "u-client-1",
        "type_key": "singleDay",
        "status": "expired",
        "valid_until": "15.08.2025",
        "purchase_date": "15.08.2025",
        "rides_used": 12,
    },
    {
        "id": "P004",
        "user_id": "u-client-1",
        "type_key": "multiDay",
        "status": "lost",
        "valid_until": "23.03.2026",
        "purchase_date": "20.03.2026",
        "rides_used": 5,
    },
]

PASS_PRODUCTS: list[dict] = [
    {"id": "single-day", "product_key": "singleDay", "price": 59.99, "popular": False},
    {"id": "3-day", "product_key": "threeDay", "price": 149.99, "popular": False},
    {"id": "season", "product_key": "season", "price": 299.99, "popular": True},
    {"id": "vip-monthly", "product_key": "vipMonthly", "price": 149.99, "popular": False},
]

TRANSACTIONS: list[dict] = [
    {
        "id": "T001",
        "user_id": "u-client-1",
        "date": "1.04.2026",
        "time": "10:30:00",
        "type": "purchase",
        "detail_key": "seasonPass",
        "amount": -299.99,
        "status": "completed",
    },
    {
        "id": "T002",
        "user_id": "u-client-1",
        "date": "10.05.2026",
        "time": "14:22:00",
        "type": "ride",
        "detail_key": "seasonPass",
        "amount": None,
        "status": "completed",
    },
    {
        "id": "T003",
        "user_id": "u-client-1",
        "date": "15.08.2025",
        "time": "09:15:00",
        "type": "purchase",
        "detail_key": "singleDayPass",
        "amount": -59.99,
        "status": "completed",
    },
    {
        "id": "T004",
        "user_id": "u-client-1",
        "date": "20.03.2026",
        "time": "11:45:00",
        "type": "purchase",
        "detail_key": "multiDayPass",
        "amount": -179.99,
        "status": "completed",
    },
]

RIDES: list[dict] = [
    {
        "id": "r1",
        "name_key": "thunderStrike",
        "type_key": "rollerCoaster",
        "status": "operational",
        "open_time": "09:00",
        "close_time": "22:00",
        "wait_time": "45 min",
        "capacity": "1200/hour",
    },
    {
        "id": "r2",
        "name_key": "splashMountain",
        "type_key": "waterRide",
        "status": "operational",
        "open_time": "10:00",
        "close_time": "21:00",
        "wait_time": "30 min",
        "capacity": "800/hour",
    },
    {
        "id": "r3",
        "name_key": "skyLoop",
        "type_key": "rollerCoaster",
        "status": "maintenance",
        "open_time": None,
        "close_time": None,
        "wait_time": None,
        "capacity": "1000/hour",
    },
    {
        "id": "r4",
        "name_key": "familyCoaster",
        "type_key": "family",
        "status": "operational",
        "open_time": "09:00",
        "close_time": "20:00",
        "wait_time": "15 min",
        "capacity": "600/hour",
    },
    {
        "id": "r5",
        "name_key": "verticalDrop",
        "type_key": "thrill",
        "status": "operational",
        "open_time": "11:00",
        "close_time": "22:00",
        "wait_time": "60 min",
        "capacity": "900/hour",
    },
    {
        "id": "r6",
        "name_key": "waveRider",
        "type_key": "waterRide",
        "status": "closed",
        "open_time": None,
        "close_time": None,
        "wait_time": None,
        "capacity": "700/hour",
    },
]


def valid_until_for_product(product_key: str, now: datetime) -> str:
    if product_key == "singleDay":
        return format_date(now)
    if product_key == "threeDay":
        return format_date(now + timedelta(days=2))
    if product_key == "vipMonthly":
        return format_date(now + timedelta(days=30))
    return f"31.10.{now.year}"


def normalize_type_key(type_key: str) -> str:
    return PRODUCT_TO_TYPE_KEY.get(type_key, type_key)


def ensure_seed_data(db: Session) -> None:
    if db.query(User).count() > 0:
        return

    for item in DEMO_USERS:
        db.add(User(**item))

    for item in PASSES:
        db.add(Pass(**item))

    for item in PASS_PRODUCTS:
        db.add(PassProduct(**item))

    for item in TRANSACTIONS:
        db.add(Transaction(**item))

    for item in RIDES:
        db.add(Ride(**item))

    db.add(AppSetting(key="schedule_date", value=SCHEDULE_DATE))
    db.commit()


def next_pass_id(db: Session) -> str:
    existing = db.query(Pass.id).all()
    numbers = [
        int(row[0][1:])
        for row in existing
        if row[0].startswith("P") and row[0][1:].isdigit()
    ]
    return f"P{max(numbers, default=0) + 1:03d}"


def next_transaction_id(db: Session) -> str:
    existing = db.query(Transaction.id).all()
    numbers = [
        int(row[0][1:])
        for row in existing
        if row[0].startswith("T") and row[0][1:].isdigit()
    ]
    return f"T{max(numbers, default=0) + 1:03d}"


def next_notification_id(db: Session) -> str:
    from app.models import Notification

    existing = db.query(Notification.id).all()
    numbers = [
        int(row[0][1:])
        for row in existing
        if row[0].startswith("N") and row[0][1:].isdigit()
    ]
    return f"N{max(numbers, default=0) + 1:03d}"


def format_date(value: datetime) -> str:
    return f"{value.day}.{value.month:02d}.{value.year}"
