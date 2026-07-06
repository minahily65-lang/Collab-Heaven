from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from datetime import datetime

from models import db, Booking
from utils.pricing import calculate_price

booking_bp = Blueprint("booking", __name__)

# ---------------- HELPER: CHECK AVAILABILITY ----------------
def is_workspace_available(workspace_id, start_time, end_time):
    conflict = Booking.query.filter(
        Booking.workspace_id == workspace_id,
        Booking.status == "booked",
        Booking.start_time < end_time,
        Booking.end_time > start_time
    ).first()

    return conflict is None


# ---------------- CREATE BOOKING ----------------
@booking_bp.route("/create", methods=["POST"])
@jwt_required()
def create_booking():

    user_id = int(get_jwt_identity())  # ✅ FIXED

    data = request.json

    start = datetime.fromisoformat(data["start_time"])
    end = datetime.fromisoformat(data["end_time"])

    workspace_id = data["workspace_id"]

    level = data.get("level", "basic")

    # ⛔ CHECK AVAILABILITY
    if not is_workspace_available(workspace_id, start, end):
        return jsonify({
            "msg": "This workspace is already booked"
        }), 400

    hours = (end - start).total_seconds() / 3600

    # 💰 PRICING
    total, advance, remaining = calculate_price(
        data["workspace_type"],
        level,
        hours,
        data["people_count"]
    )

    booking = Booking(
        user_id=user_id,
        workspace_id=workspace_id,
        start_time=start,
        end_time=end,
        people_count=data["people_count"],
        level=level,  # ✅ FIXED
        total_price=total,
        advance_payment=advance,
        remaining_payment=remaining,
        status="booked"
    )

    db.session.add(booking)
    db.session.commit()

    return jsonify({
        "msg": "Booking successful",
        "level": level,
        "total": total,
        "advance": advance,
        "remaining": remaining
    }), 201


# ---------------- GET USER BOOKINGS ----------------
@booking_bp.route("/my-bookings", methods=["GET"])
@jwt_required()
def my_bookings():

    user_id = int(get_jwt_identity())  # ✅ FIXED

    bookings = Booking.query.filter_by(user_id=user_id).all()

    result = []

    for b in bookings:
        now = datetime.now()
        active = b.start_time <= now <= b.end_time

        result.append({
            "id": b.id,
            "workspace_id": b.workspace_id,
            "start_time": b.start_time.isoformat(),
            "end_time": b.end_time.isoformat(),
            "level": b.level,  # ✅ FIXED
            "total": b.total_price,
            "status": "active" if active else "booked"
        })

    return jsonify(result)