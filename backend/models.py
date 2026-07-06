from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

# Initialize Database
db = SQLAlchemy()


# ================= USERS =================
class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)

    name = db.Column(db.String(100), nullable=False)

    email = db.Column(db.String(120), unique=True, nullable=False)

    password = db.Column(db.String(200), nullable=False)

    role = db.Column(db.String(20), default="user")

    created_at = db.Column(db.DateTime, default=datetime.utcnow)


class Workspace(db.Model):

    __tablename__ = "workspaces"

    workspace_id = db.Column(
        db.Integer,
        primary_key=True
    )

    workspace_name = db.Column(
        db.String(150),
        nullable=False
    )

    description = db.Column(db.Text)

    location = db.Column(db.String(200))

    city = db.Column(db.String(100))

    hourly_price = db.Column(db.Float)

    capacity = db.Column(db.Integer)

    status = db.Column(
        db.String(20),
        default="available"
    )

    created_at = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )
# ================= BOOKINGS =================
class Booking(db.Model):
    __tablename__ = "bookings"

    id = db.Column(db.Integer, primary_key=True)

    user_id = db.Column(
        db.Integer,
        db.ForeignKey("users.id"),
        nullable=False
    )

    workspace_id = db.Column(
        db.Integer,
        db.ForeignKey("workspaces.workspace_id"),
        nullable=False
    )

    start_time = db.Column(db.DateTime)

    end_time = db.Column(db.DateTime)

    people_count = db.Column(db.Integer)

    level = db.Column(db.String(20))

    total_price = db.Column(db.Float)

    advance_payment = db.Column(db.Float)

    remaining_payment = db.Column(db.Float)

    status = db.Column(db.String(20), default="booked")

    created_at = db.Column(db.DateTime, default=datetime.utcnow)


# ================= PAYMENTS =================
class Payment(db.Model):
    __tablename__ = "payments"

    id = db.Column(db.Integer, primary_key=True)

    booking_id = db.Column(
        db.Integer,
        db.ForeignKey("bookings.id"),
        nullable=False
    )

    amount = db.Column(db.Float)

    payment_type = db.Column(db.String(20))

    payment_method = db.Column(db.String(50))

    status = db.Column(db.String(20), default="pending")

    created_at = db.Column(db.DateTime, default=datetime.utcnow)


# ================= FACILITIES =================
class Facility(db.Model):
    __tablename__ = "facilities"

    id = db.Column(db.Integer, primary_key=True)

    name = db.Column(db.String(100), nullable=False)


# ================= WORKSPACE FACILITIES =================
class WorkspaceFacility(db.Model):
    __tablename__ = "workspace_facilities"

    id = db.Column(db.Integer, primary_key=True)

    workspace_id = db.Column(
        db.Integer,
        db.ForeignKey("workspaces.id"),
        nullable=False
    )

    facility_id = db.Column(
        db.Integer,
        db.ForeignKey("facilities.id"),
        nullable=False
    )