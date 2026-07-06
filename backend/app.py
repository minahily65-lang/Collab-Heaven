import sys
import os

from flask import Flask, render_template
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from datetime import datetime

# =========================================
# PATH SETUP
# =========================================

sys.path.append(
    os.path.abspath(
        os.path.join(os.path.dirname(__file__), "..")
    )
)

# =========================================
# IMPORTS
# =========================================

from models import db, Workspace, User, Booking

from routes.auth import auth_bp
from routes.booking import booking_bp

# =========================================
# FLASK APP
# =========================================

app = Flask(
    __name__,
    template_folder="../frontend",
    static_folder="../frontend"
)

# =========================================
# POSTGRESQL DATABASE CONFIGURATION
# =========================================

app.config["SQLALCHEMY_DATABASE_URI"] = (
    "postgresql://postgres:1234@localhost:5432/collab_heaven"
)

app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

app.config["JWT_SECRET_KEY"] = "collab_haven_secret_key"

# =========================================
# INITIALIZE EXTENSIONS
# =========================================

db.init_app(app)

CORS(app)

jwt = JWTManager(app)

# =========================================
# REGISTER BLUEPRINTS
# =========================================

app.register_blueprint(auth_bp)

app.register_blueprint(
    booking_bp,
    url_prefix="/booking"
)

# =========================================
# FRONTEND ROUTES
# =========================================

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/booking")
def booking():
    return render_template("booking.html")


@app.route("/workspace-details")
def workspace_details():
    return render_template("workspace-details.html")


@app.route("/booking-form")
def booking_form():
    return render_template("booking-form.html")


@app.route("/agreement")
def agreement():
    return render_template("agreement.html")


@app.route("/bill")
def bill():
    return render_template("bill.html")

# =========================================
# DATABASE DISPLAY ROUTES
# =========================================

@app.route("/workspaces")
def show_workspaces():

    all_workspaces = Workspace.query.all()

    return render_template(
        "workspaces.html",
        workspaces=all_workspaces
    )


@app.route("/users")
def show_users():

    users = User.query.all()

    return render_template(
        "users.html",
        users=users
    )


@app.route("/bookings")
def show_bookings():

    bookings = Booking.query.all()

    return render_template(
        "bookings.html",
        bookings=bookings
    )

# =========================================
# DATABASE INITIALIZATION
# =========================================

def initialize_database():

    with app.app_context():

        db.create_all()

        # INSERT DATA ONLY IF EMPTY
        if not Workspace.query.first():

            workspace1 = Workspace(
                workspace_name="Floor Workspace",
                description="Spacious collaborative workspace with premium facilities.",
                location="Johar Town",
                city="Lahore",
                hourly_price=3000,
                capacity=20,
                status="available"
            )

            workspace2 = Workspace(
                workspace_name="Conference Hall",
                description="Professional conference hall for seminars and meetings.",
                location="DHA",
                city="Lahore",
                hourly_price=5000,
                capacity=60,
                status="available"
            )

            workspace3 = Workspace(
                workspace_name="Luxury Cabin",
                description="Luxury private cabin with peaceful environment.",
                location="Gulberg",
                city="Lahore",
                hourly_price=2500,
                capacity=4,
                status="available"
            )

            workspace4 = Workspace(
                workspace_name="Executive Cabin",
                description="Executive workspace for professionals.",
                location="Blue Area",
                city="Islamabad",
                hourly_price=2800,
                capacity=5,
                status="available"
            )

            workspace5 = Workspace(
                workspace_name="Premium Workspace Cabin",
                description="Premium modern cabin with fast internet and privacy.",
                location="Gulshan",
                city="Karachi",
                hourly_price=3200,
                capacity=6,
                status="available"
            )

            workspace6 = Workspace(
                workspace_name="Shared Corporate Floor",
                description="Shared corporate workspace with collaborative setup.",
                location="Clifton",
                city="Karachi",
                hourly_price=4500,
                capacity=30,
                status="available"
            )

            workspace7 = Workspace(
                workspace_name="Creative Workspace",
                description="Creative environment for freelancers.",
                location="Model Town",
                city="Lahore",
                hourly_price=2200,
                capacity=12,
                status="available"
            )

            workspace8 = Workspace(
                workspace_name="Business Hub Floor",
                description="Professional business floor with enterprise facilities.",
                location="F-7",
                city="Islamabad",
                hourly_price=6000,
                capacity=40,
                status="available"
            )

            workspace9 = Workspace(
                workspace_name="Modern Workspace Floor",
                description="Modern floor workspace with stylish interior.",
                location="Bahria Town",
                city="Lahore",
                hourly_price=5500,
                capacity=35,
                status="available"
            )

            workspace10 = Workspace(
                workspace_name="Event Hall",
                description="Large event hall for gatherings and workshops.",
                location="DHA",
                city="Karachi",
                hourly_price=8000,
                capacity=100,
                status="available"
            )

            workspace11 = Workspace(
                workspace_name="Luxury Conference Hall",
                description="Luxury hall with premium seating and presentation system.",
                location="Johar Town",
                city="Lahore",
                hourly_price=9000,
                capacity=120,
                status="available"
            )

            workspace12 = Workspace(
                workspace_name="Business Meeting Room",
                description="Compact business meeting room with smart facilities.",
                location="Gulberg",
                city="Lahore",
                hourly_price=1800,
                capacity=10,
                status="available"
            )

            workspace13 = Workspace(
                workspace_name="Premium Private Room",
                description="Private premium room for confidential meetings.",
                location="PECHS",
                city="Karachi",
                hourly_price=3500,
                capacity=3,
                status="available"
            )

            db.session.add_all([
                workspace1,
                workspace2,
                workspace3,
                workspace4,
                workspace5,
                workspace6,
                workspace7,
                workspace8,
                workspace9,
                workspace10,
                workspace11,
                workspace12,
                workspace13
            ])

            db.session.commit()

            print("✅ Database Initialized Successfully")

# =========================================
# RUN APP
# =========================================

if __name__ == "__main__":

    initialize_database()

    app.run(
        debug=True,
        host="0.0.0.0",
        port=5000
    )