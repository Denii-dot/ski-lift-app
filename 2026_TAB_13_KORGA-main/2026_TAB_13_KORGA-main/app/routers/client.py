from fastapi import APIRouter, Depends, Header, HTTPException

from app import store
from app.schemas import (
    DashboardOut,
    NotificationOut,
    NotificationSummaryOut,
    PassOut,
    PassProductOut,
    PurchaseRequest,
    ReportLostRequest,
    RideOut,
    RideStatusSummaryOut,
    TransactionOut,
    TransactionSummaryOut,
)

router = APIRouter(prefix="/api/client", tags=["client"])


def require_user_id(
    x_user_id: str | None = Header(default=None, alias="X-User-Id"),
) -> str:
    if not x_user_id:
        raise HTTPException(status_code=401, detail="Missing user id")
    return x_user_id


@router.get("/dashboard", response_model=DashboardOut)
def get_dashboard(user_id: str = Depends(require_user_id)) -> DashboardOut:
    data = store.get_dashboard(user_id)
    return DashboardOut(**data)


@router.get("/passes", response_model=list[PassOut])
def get_passes(user_id: str = Depends(require_user_id)) -> list[PassOut]:
    return [PassOut(**item) for item in store.get_passes(user_id)]


@router.get("/passes/products", response_model=list[PassProductOut])
def get_pass_products() -> list[PassProductOut]:
    return [PassProductOut(**item) for item in store.get_pass_products()]


@router.post("/passes/purchase")
def purchase_pass(
    payload: PurchaseRequest,
    user_id: str = Depends(require_user_id),
) -> dict[str, bool]:
    if not store.purchase_pass(payload.productKey, user_id):
        raise HTTPException(status_code=404, detail="Product not found")
    return {"ok": True}


@router.get("/transactions", response_model=list[TransactionOut])
def get_transactions(
    user_id: str = Depends(require_user_id),
) -> list[TransactionOut]:
    return [TransactionOut(**item) for item in store.get_transactions(user_id)]


@router.get("/transactions/summary", response_model=TransactionSummaryOut)
def get_transaction_summary(
    user_id: str = Depends(require_user_id),
) -> TransactionSummaryOut:
    return TransactionSummaryOut(**store.get_transaction_summary(user_id))


@router.get("/rides/schedule")
def get_ride_schedule() -> dict:
    return {
        "scheduleDate": store.get_schedule_date(),
        "rides": [RideOut(**item) for item in store.get_rides()],
        "summary": RideStatusSummaryOut(**store.get_ride_status_summary()),
    }


@router.get("/passes/reportable", response_model=list[PassOut])
def get_reportable_passes(
    user_id: str = Depends(require_user_id),
) -> list[PassOut]:
    return [PassOut(**item) for item in store.get_reportable_passes(user_id)]


@router.post("/passes/report-lost")
def report_lost_pass(
    payload: ReportLostRequest,
    user_id: str = Depends(require_user_id),
) -> dict[str, bool]:
    if not store.report_lost_pass(payload.passId, payload.reason, user_id):
        raise HTTPException(status_code=404, detail="Pass not found")
    return {"ok": True}


@router.get("/notifications", response_model=NotificationSummaryOut)
def get_notifications(
    user_id: str = Depends(require_user_id),
) -> NotificationSummaryOut:
    items = store.get_notifications(user_id)
    unread = store.get_unread_notification_count(user_id)
    return NotificationSummaryOut(
        unreadCount=unread,
        items=[NotificationOut(**item) for item in items],
    )


@router.post("/notifications/read-all")
def mark_notifications_read(
    user_id: str = Depends(require_user_id),
) -> dict[str, int]:
    updated = store.mark_notifications_read(user_id)
    return {"updated": updated}
