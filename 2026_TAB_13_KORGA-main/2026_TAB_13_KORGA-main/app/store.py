from __future__ import annotations

from datetime import datetime
from typing import Any

from passlib.context import CryptContext
from sqlalchemy import inspect, text
from sqlalchemy.orm import Session

from app.database import SessionLocal, engine
from app.models import AppSetting, Notification, Pass, PassProduct, Ride, Transaction, User
from app.seed import (
    PRODUCT_DETAIL_KEYS,
    PRODUCT_TO_TYPE_KEY,
    ensure_seed_data,
    format_date,
    next_notification_id,
    next_pass_id,
    next_transaction_id,
    normalize_type_key,
    valid_until_for_product,
)

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

ROLE_TO_EMAIL = {
    "client": "client@demo.skilift.pl",
    "employee": "employee@demo.skilift.pl",
    "manager": "manager@demo.skilift.pl",
    "guest": "guest@demo.skilift.pl",
}


def _with_session(fn):
    def wrapper(*args, **kwargs):
        db = SessionLocal()
        try:
            return fn(db, *args, **kwargs)
        finally:
            db.close()

    return wrapper


def user_out(record: User) -> dict[str, str]:
    return {
        "id": record.id,
        "email": record.email,
        "name": record.name,
        "role": record.role,
    }


def pass_out(record: Pass) -> dict[str, Any]:
    return {
        "id": record.id,
        "typeKey": normalize_type_key(record.type_key),
        "status": record.status,
        "validUntil": record.valid_until,
        "purchaseDate": record.purchase_date,
        "ridesUsed": record.rides_used,
    }


def product_out(record: PassProduct) -> dict[str, Any]:
    return {
        "id": record.id,
        "productKey": record.product_key,
        "price": record.price,
        "popular": record.popular,
    }


def transaction_out(record: Transaction) -> dict[str, Any]:
    return {
        "id": record.id,
        "date": record.date,
        "time": record.time,
        "type": record.type,
        "detailKey": record.detail_key,
        "amount": record.amount,
        "status": record.status,
    }


def ride_out(record: Ride) -> dict[str, Any]:
    return {
        "id": record.id,
        "nameKey": record.name_key,
        "typeKey": record.type_key,
        "status": record.status,
        "openTime": record.open_time,
        "closeTime": record.close_time,
        "waitTime": record.wait_time,
        "capacity": record.capacity,
    }


def notification_out(record: Notification) -> dict[str, Any]:
    return {
        "id": record.id,
        "kind": record.kind,
        "passId": record.pass_id,
        "typeKey": normalize_type_key(record.type_key),
        "validFrom": record.valid_from,
        "validUntil": record.valid_until,
        "read": record.read,
        "createdAt": record.created_at.isoformat(),
    }


def _user_passes_query(db: Session, user_id: str):
    return db.query(Pass).filter(Pass.user_id == user_id).order_by(Pass.id)


def _user_transactions_query(db: Session, user_id: str):
    return db.query(Transaction).filter(Transaction.user_id == user_id).order_by(
        Transaction.id
    )


def _create_notification(
    db: Session,
    *,
    user_id: str,
    kind: str,
    pass_id: str,
    type_key: str,
    valid_from: str,
    valid_until: str,
) -> None:
    db.add(
        Notification(
            id=next_notification_id(db),
            user_id=user_id,
            kind=kind,
            pass_id=pass_id,
            type_key=type_key,
            valid_from=valid_from,
            valid_until=valid_until,
            read=False,
            created_at=datetime.utcnow(),
        )
    )


@_with_session
def find_user_by_email(db: Session, email: str) -> User | None:
    normalized = email.strip().lower()
    return db.query(User).filter(User.email == normalized).first()


@_with_session
def authenticate(db: Session, email: str, password: str) -> dict[str, str] | None:
    user = find_user_by_email(email)
    if not user:
        return None

    if user.is_demo:
        return user_out(user)

    if user.password_hash and pwd_context.verify(password, user.password_hash):
        return user_out(user)
    return None


@_with_session
def quick_login_role(db: Session, role: str) -> dict[str, str] | None:
    email = ROLE_TO_EMAIL.get(role)
    if not email:
        return None
    user = db.query(User).filter(User.email == email).first()
    return user_out(user) if user else None


@_with_session
def register_user(
    db: Session,
    full_name: str,
    email: str,
    password: str,
    confirm_password: str,
) -> tuple[dict[str, str] | None, str | None]:
    normalized = email.strip().lower()
    name = full_name.strip()

    if not name:
        return None, "emptyName"
    if len(password) < 4:
        return None, "passwordShort"
    if password != confirm_password:
        return None, "passwordMismatch"

    existing = db.query(User).filter(User.email == normalized).first()
    if existing:
        return None, "emailExists"

    record = User(
        id=f"u-registered-{db.query(User).filter(User.is_demo.is_(False)).count() + 1}",
        email=normalized,
        name=name,
        role="client",
        password_hash=pwd_context.hash(password),
        is_demo=False,
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return user_out(record), None


@_with_session
def get_passes(db: Session, user_id: str) -> list[dict[str, Any]]:
    return [pass_out(item) for item in _user_passes_query(db, user_id).all()]


@_with_session
def get_pass_products(db: Session) -> list[dict[str, Any]]:
    return [
        product_out(item)
        for item in db.query(PassProduct).order_by(PassProduct.id).all()
    ]


@_with_session
def get_transactions(db: Session, user_id: str) -> list[dict[str, Any]]:
    return [transaction_out(item) for item in _user_transactions_query(db, user_id).all()]


@_with_session
def get_rides(db: Session) -> list[dict[str, Any]]:
    return [ride_out(item) for item in db.query(Ride).order_by(Ride.id).all()]


@_with_session
def get_dashboard(db: Session, user_id: str) -> dict[str, Any]:
    passes = get_passes(user_id)
    transactions = get_transactions(user_id)
    rides = get_rides()
    active_pass = next((p for p in passes if p["status"] == "active"), None)

    total_spent = sum(
        abs(t["amount"]) for t in transactions if t["amount"] is not None
    )

    return {
        "stats": {
            "activePasses": sum(1 for p in passes if p["status"] == "active"),
            "totalSpent": round(total_spent, 2),
            "ridesThisMonth": sum(1 for t in transactions if t["type"] == "ride"),
            "operationalRides": sum(
                1 for r in rides if r["status"] == "operational"
            ),
        },
        "passes": passes,
        "recentTransactions": transactions[:3],
        "activePass": active_pass,
    }


@_with_session
def get_transaction_summary(db: Session, user_id: str) -> dict[str, Any]:
    transactions = get_transactions(user_id)
    total_spent = sum(
        abs(t["amount"]) for t in transactions if t["amount"] is not None
    )
    return {
        "totalTransactions": len(transactions),
        "totalSpent": round(total_spent, 2),
        "ridesTaken": sum(1 for t in transactions if t["type"] == "ride"),
    }


@_with_session
def get_ride_status_summary(db: Session) -> dict[str, int]:
    rides = get_rides()
    return {
        "operational": sum(1 for r in rides if r["status"] == "operational"),
        "maintenance": sum(1 for r in rides if r["status"] == "maintenance"),
        "closed": sum(1 for r in rides if r["status"] == "closed"),
    }


@_with_session
def get_reportable_passes(db: Session, user_id: str) -> list[dict[str, Any]]:
    return [
        pass_out(item)
        for item in _user_passes_query(db, user_id)
        .filter(Pass.status == "active")
        .all()
    ]


@_with_session
def report_lost_pass(
    db: Session, pass_id: str, reason: str, user_id: str
) -> bool:
    record = db.get(Pass, pass_id)
    if not record or record.status != "active" or record.user_id != user_id:
        return False

    record.status = "lost"
    _create_notification(
        db,
        user_id=user_id,
        kind="pass_lost",
        pass_id=record.id,
        type_key=normalize_type_key(record.type_key),
        valid_from=record.purchase_date,
        valid_until=record.valid_until,
    )
    db.commit()
    return True


@_with_session
def purchase_pass(db: Session, product_key: str, user_id: str) -> bool:
    product = (
        db.query(PassProduct).filter(PassProduct.product_key == product_key).first()
    )
    if not product:
        return False

    now = datetime.now()
    pass_id = next_pass_id(db)
    transaction_id = next_transaction_id(db)
    type_key = PRODUCT_TO_TYPE_KEY.get(product_key, product_key)
    purchase_date = format_date(now)
    valid_until = valid_until_for_product(product_key, now)

    db.add(
        Pass(
            id=pass_id,
            user_id=user_id,
            type_key=type_key,
            status="active",
            valid_until=valid_until,
            purchase_date=purchase_date,
            rides_used=0,
        )
    )
    db.add(
        Transaction(
            id=transaction_id,
            user_id=user_id,
            date=purchase_date,
            time=now.strftime("%H:%M:%S"),
            type="purchase",
            detail_key=PRODUCT_DETAIL_KEYS.get(product_key, "seasonPass"),
            amount=-product.price,
            status="completed",
        )
    )
    _create_notification(
        db,
        user_id=user_id,
        kind="pass_purchased",
        pass_id=pass_id,
        type_key=type_key,
        valid_from=purchase_date,
        valid_until=valid_until,
    )
    db.commit()
    return True


@_with_session
def get_notifications(db: Session, user_id: str) -> list[dict[str, Any]]:
    items = (
        db.query(Notification)
        .filter(Notification.user_id == user_id)
        .order_by(Notification.created_at.desc())
        .all()
    )
    return [notification_out(item) for item in items]


@_with_session
def get_unread_notification_count(db: Session, user_id: str) -> int:
    return (
        db.query(Notification)
        .filter(Notification.user_id == user_id, Notification.read.is_(False))
        .count()
    )


@_with_session
def mark_notifications_read(db: Session, user_id: str) -> int:
    updated = (
        db.query(Notification)
        .filter(Notification.user_id == user_id, Notification.read.is_(False))
        .update({"read": True})
    )
    db.commit()
    return updated


@_with_session
def get_schedule_date(db: Session) -> str:
    setting = db.get(AppSetting, "schedule_date")
    return setting.value if setting else ""


def migrate_schema() -> None:
    from app.database import Base

    Base.metadata.create_all(bind=engine)
    inspector = inspect(engine)
    tables = inspector.get_table_names()

    if "passes" in tables:
        pass_cols = {col["name"] for col in inspector.get_columns("passes")}
        if "user_id" not in pass_cols:
            with engine.begin() as conn:
                conn.execute(
                    text(
                        "ALTER TABLE passes ADD COLUMN user_id VARCHAR DEFAULT 'u-client-1'"
                    )
                )
                conn.execute(
                    text("UPDATE passes SET user_id = 'u-client-1' WHERE user_id IS NULL")
                )

    if "transactions" in tables:
        tx_cols = {col["name"] for col in inspector.get_columns("transactions")}
        if "user_id" not in tx_cols:
            with engine.begin() as conn:
                conn.execute(
                    text(
                        "ALTER TABLE transactions ADD COLUMN user_id VARCHAR DEFAULT 'u-client-1'"
                    )
                )
                conn.execute(
                    text(
                        "UPDATE transactions SET user_id = 'u-client-1' WHERE user_id IS NULL"
                    )
                )

    with engine.begin() as conn:
        conn.execute(
            text("UPDATE passes SET type_key = 'multiDay' WHERE type_key = 'threeDay'")
        )
        conn.execute(
            text("UPDATE passes SET type_key = 'season' WHERE type_key = 'vipMonthly'")
        )


def init_db() -> None:
    migrate_schema()
    db = SessionLocal()
    try:
        ensure_seed_data(db)
    finally:
        db.close()
