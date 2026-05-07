from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv()

# Flask app config
app = Flask(
    __name__,
    static_folder="../dist",
    static_url_path="/"
)

CORS(app)

# Database configuration
app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv(
    "DATABASE_URL",
    "postgresql://postgres:password@localhost:5432/waste_management"
)
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)

# -----------------------------
# MODELS
# -----------------------------

class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    role = db.Column(db.String(20), nullable=False)  # citizen, driver, admin
    email = db.Column(db.String(120), unique=True, nullable=False)

    def to_dict(self):
        return {
            "id": self.id,
            "username": self.username,
            "role": self.role,
            "email": self.email
        }


class Bin(db.Model):
    __tablename__ = "bins"

    id = db.Column(db.String(20), primary_key=True)
    lat = db.Column(db.Float, nullable=False)
    lng = db.Column(db.Float, nullable=False)
    fill_level = db.Column(db.Integer, default=0)
    type = db.Column(db.String(20), nullable=False)
    last_serviced = db.Column(db.DateTime, default=datetime.utcnow)
    status = db.Column(db.String(20), default="normal")

    def to_dict(self):
        return {
            "id": self.id,
            "location": {
                "lat": self.lat,
                "lng": self.lng
            },
            "fillLevel": self.fill_level,
            "type": self.type,
            "lastServiced": self.last_serviced.isoformat(),
            "status": self.status
        }


class Truck(db.Model):
    __tablename__ = "trucks"

    id = db.Column(db.String(20), primary_key=True)
    status = db.Column(db.String(20), nullable=False)
    lat = db.Column(db.Float, nullable=False)
    lng = db.Column(db.Float, nullable=False)
    capacity = db.Column(db.Integer, default=0)
    driver_id = db.Column(db.Integer, db.ForeignKey("users.id"))

    def to_dict(self):
        return {
            "id": self.id,
            "status": self.status,
            "location": {
                "lat": self.lat,
                "lng": self.lng
            },
            "capacity": self.capacity,
            "driver_id": self.driver_id
        }


class Complaint(db.Model):
    __tablename__ = "complaints"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"))
    title = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text, nullable=False)
    status = db.Column(db.String(20), default="pending")
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            "id": self.id,
            "title": self.title,
            "description": self.description,
            "status": self.status,
            "created_at": self.created_at.isoformat()
        }


class Payment(db.Model):
    __tablename__ = "payments"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"))
    amount = db.Column(db.Float, nullable=False)
    type = db.Column(db.String(50), nullable=False)
    status = db.Column(db.String(20), default="pending")
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            "id": self.id,
            "amount": self.amount,
            "type": self.type,
            "status": self.status,
            "created_at": self.created_at.isoformat()
        }


class WasteRequest(db.Model):
    __tablename__ = "waste_requests"

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("users.id"))
    address = db.Column(db.String(200), nullable=False)
    waste_type = db.Column(db.String(50), nullable=False)
    status = db.Column(db.String(20), default="requested")
    scheduled_date = db.Column(db.DateTime)

    def to_dict(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "address": self.address,
            "waste_type": self.waste_type,
            "status": self.status,
            "scheduled_date": self.scheduled_date.isoformat() if self.scheduled_date else None
        }


# -----------------------------
# DATABASE INIT
# -----------------------------
with app.app_context():
    try:
        db.create_all()
        print("Database connected successfully.")
    except Exception as e:
        print(f"Database setup error: {e}")


# -----------------------------
# HEALTH CHECK
# -----------------------------
@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "success",
        "message": "Waste Management API is running"
    })


# -----------------------------
# BIN ROUTES
# -----------------------------
@app.route("/api/bins", methods=["GET"])
def get_bins():
    bins = Bin.query.all()
    return jsonify([b.to_dict() for b in bins])


@app.route("/api/bins/<bin_id>", methods=["PUT"])
def update_bin(bin_id):
    bin_item = Bin.query.get_or_404(bin_id)
    data = request.json

    bin_item.fill_level = data.get("fill_level", bin_item.fill_level)
    bin_item.status = data.get("status", bin_item.status)

    db.session.commit()

    return jsonify({
        "message": "Bin updated successfully",
        "data": bin_item.to_dict()
    })


# -----------------------------
# TRUCK ROUTES
# -----------------------------
@app.route("/api/trucks", methods=["GET"])
def get_trucks():
    trucks = Truck.query.all()
    return jsonify([t.to_dict() for t in trucks])


# -----------------------------
# COMPLAINT ROUTES
# -----------------------------
@app.route("/api/complaints", methods=["GET", "POST"])
def handle_complaints():
    if request.method == "POST":
        try:
            data = request.json

            complaint = Complaint(
                user_id=data.get("user_id"),
                title=data["title"],
                description=data["description"]
            )

            db.session.add(complaint)
            db.session.commit()

            return jsonify({
                "message": "Complaint submitted successfully",
                "data": complaint.to_dict()
            }), 201

        except Exception as e:
            return jsonify({"error": str(e)}), 400

    complaints = Complaint.query.all()
    return jsonify([c.to_dict() for c in complaints])


@app.route("/api/complaints/<int:id>", methods=["PUT"])
def resolve_complaint(id):
    complaint = Complaint.query.get_or_404(id)
    complaint.status = "resolved"
    db.session.commit()

    return jsonify({
        "message": "Complaint resolved successfully"
    })


# -----------------------------
# PAYMENT ROUTES
# -----------------------------
@app.route("/api/payments", methods=["GET", "POST"])
def handle_payments():
    if request.method == "POST":
        try:
            data = request.json

            payment = Payment(
                user_id=data.get("user_id"),
                amount=data["amount"],
                type=data["type"]
            )

            db.session.add(payment)
            db.session.commit()

            return jsonify({
                "message": "Payment created successfully",
                "data": payment.to_dict()
            }), 201

        except Exception as e:
            return jsonify({"error": str(e)}), 400

    payments = Payment.query.all()
    return jsonify([p.to_dict() for p in payments])


@app.route("/api/payments/<int:id>", methods=["PUT"])
def update_payment(id):
    payment = Payment.query.get_or_404(id)
    payment.status = "paid"
    db.session.commit()

    return jsonify({
        "message": "Payment updated successfully"
    })


# -----------------------------
# WASTE REQUEST ROUTES
# -----------------------------
@app.route("/api/waste-requests", methods=["GET", "POST"])
def handle_waste_requests():
    if request.method == "POST":
        data = request.json

        scheduled_date = None
        if data.get("scheduled_date"):
            scheduled_date = datetime.fromisoformat(data["scheduled_date"])

        request_data = WasteRequest(
            user_id=data.get("user_id"),
            address=data["address"],
            waste_type=data["waste_type"],
            scheduled_date=scheduled_date
        )

        db.session.add(request_data)
        db.session.commit()

        return jsonify({
            "message": "Waste pickup request submitted",
            "data": request_data.to_dict()
        }), 201

    requests_data = WasteRequest.query.all()
    return jsonify([r.to_dict() for r in requests_data])


# -----------------------------
# DASHBOARD STATS
# -----------------------------
@app.route("/api/stats", methods=["GET"])
def get_stats():
    return jsonify({
        "totalWasteCollected": 12540,
        "recyclingRate": 64,
        "activeTrucks": Truck.query.count(),
        "pendingAlerts": Bin.query.filter_by(status="critical").count(),
        "unpaidBills": Payment.query.filter_by(status="pending").count(),
        "openComplaints": Complaint.query.filter_by(status="pending").count()
    })


# -----------------------------
# SERVE REACT FRONTEND
# -----------------------------
@app.route("/", defaults={"path": ""})
@app.route("/<path:path>")
def serve_frontend(path):
    if path and os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)

    return send_from_directory(app.static_folder, "index.html")


# -----------------------------
# RUN APPLICATION
# -----------------------------
if __name__ == "__main__":
    app.run(
        debug=True,
        host="0.0.0.0",
        port=5000
    )