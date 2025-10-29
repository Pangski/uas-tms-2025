from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
import jwt
import bcrypt

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# JWT Configuration
JWT_SECRET = os.environ.get('JWT_SECRET', 'your-secret-key-change-in-production')
JWT_ALGORITHM = "HS256"
security = HTTPBearer()

# Create the main app
app = FastAPI()
api_router = APIRouter(prefix="/api")

# ===== MODELS =====

class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    username: str
    email: str
    role: str = "dispatcher"  # dispatcher, admin, customer
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class UserCreate(BaseModel):
    username: str
    email: str
    password: str
    role: Optional[str] = "dispatcher"

class UserLogin(BaseModel):
    username: str
    password: str

class Order(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    order_number: str
    customer_id: str
    customer_name: str
    pickup_address: str
    pickup_lat: float
    pickup_lng: float
    dropoff_address: str
    dropoff_lat: float
    dropoff_lng: float
    status: str = "planned"  # planned, in_transit, delivered, delayed, exception
    carrier_id: Optional[str] = None
    carrier_name: Optional[str] = None
    vehicle_id: Optional[str] = None
    estimated_delivery: Optional[datetime] = None
    actual_delivery: Optional[datetime] = None
    notes: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class OrderCreate(BaseModel):
    customer_name: str
    pickup_address: str
    pickup_lat: float
    pickup_lng: float
    dropoff_address: str
    dropoff_lat: float
    dropoff_lng: float
    estimated_delivery: Optional[str] = None
    notes: Optional[str] = None

class Carrier(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    contact_person: str
    email: str
    phone: str
    status: str = "active"  # active, inactive
    vehicle_count: int = 0
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class CarrierCreate(BaseModel):
    name: str
    contact_person: str
    email: str
    phone: str

class Vehicle(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    carrier_id: str
    vehicle_number: str
    driver_name: str
    driver_phone: str
    vehicle_type: str  # truck, van, motorcycle
    status: str = "available"  # available, in_transit, maintenance
    current_lat: Optional[float] = None
    current_lng: Optional[float] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class VehicleCreate(BaseModel):
    carrier_id: str
    vehicle_number: str
    driver_name: str
    driver_phone: str
    vehicle_type: str

class Customer(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    address: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class CustomerCreate(BaseModel):
    name: str
    email: str
    phone: str
    address: str

class Notification(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    order_id: Optional[str] = None
    type: str  # email, sms, system
    subject: str
    message: str
    status: str = "sent"  # sent, pending, failed
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# ===== AUTH HELPERS =====

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

def verify_password(password: str, hashed: str) -> bool:
    return bcrypt.checkpw(password.encode('utf-8'), hashed.encode('utf-8'))

def create_token(user_id: str, username: str, role: str) -> str:
    payload = {
        "user_id": user_id,
        "username": username,
        "role": role,
        "exp": datetime.now(timezone.utc) + timedelta(days=7)
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        token = credentials.credentials
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        return payload
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")

# ===== AUTH ROUTES =====

@api_router.post("/auth/register")
async def register(user_data: UserCreate):
    # Check if user exists
    existing = await db.users.find_one({"username": user_data.username})
    if existing:
        raise HTTPException(status_code=400, detail="Username already exists")
    
    # Create user
    user = User(
        username=user_data.username,
        email=user_data.email,
        role=user_data.role
    )
    user_dict = user.model_dump()
    user_dict['password_hash'] = hash_password(user_data.password)
    user_dict['created_at'] = user_dict['created_at'].isoformat()
    
    await db.users.insert_one(user_dict)
    
    token = create_token(user.id, user.username, user.role)
    return {"token": token, "user": user.model_dump()}

@api_router.post("/auth/login")
async def login(credentials: UserLogin):
    user = await db.users.find_one({"username": credentials.username})
    if not user or not verify_password(credentials.password, user['password_hash']):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    token = create_token(user['id'], user['username'], user['role'])
    return {
        "token": token,
        "user": {
            "id": user['id'],
            "username": user['username'],
            "email": user['email'],
            "role": user['role']
        }
    }

@api_router.get("/auth/me")
async def get_me(current_user: dict = Depends(get_current_user)):
    user = await db.users.find_one({"id": current_user['user_id']}, {"_id": 0, "password_hash": 0})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user

# ===== ORDERS =====

@api_router.post("/orders", response_model=Order)
async def create_order(order_data: OrderCreate, current_user: dict = Depends(get_current_user)):
    # Generate order number
    count = await db.orders.count_documents({})
    order_number = f"ORD-{count + 1001}"
    
    # Get or create customer
    customer = await db.customers.find_one({"name": order_data.customer_name}, {"_id": 0})
    if not customer:
        customer_id = str(uuid.uuid4())
    else:
        customer_id = customer['id']
    
    order = Order(
        order_number=order_number,
        customer_id=customer_id,
        customer_name=order_data.customer_name,
        pickup_address=order_data.pickup_address,
        pickup_lat=order_data.pickup_lat,
        pickup_lng=order_data.pickup_lng,
        dropoff_address=order_data.dropoff_address,
        dropoff_lat=order_data.dropoff_lat,
        dropoff_lng=order_data.dropoff_lng,
        estimated_delivery=datetime.fromisoformat(order_data.estimated_delivery) if order_data.estimated_delivery else None,
        notes=order_data.notes
    )
    
    doc = order.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    if doc['estimated_delivery']:
        doc['estimated_delivery'] = doc['estimated_delivery'].isoformat()
    
    await db.orders.insert_one(doc)
    return order

@api_router.get("/orders", response_model=List[Order])
async def get_orders(current_user: dict = Depends(get_current_user)):
    orders = await db.orders.find({}, {"_id": 0}).to_list(1000)
    for order in orders:
        if isinstance(order['created_at'], str):
            order['created_at'] = datetime.fromisoformat(order['created_at'])
        if order.get('estimated_delivery') and isinstance(order['estimated_delivery'], str):
            order['estimated_delivery'] = datetime.fromisoformat(order['estimated_delivery'])
        if order.get('actual_delivery') and isinstance(order['actual_delivery'], str):
            order['actual_delivery'] = datetime.fromisoformat(order['actual_delivery'])
    return orders

@api_router.get("/orders/{order_id}", response_model=Order)
async def get_order(order_id: str, current_user: dict = Depends(get_current_user)):
    order = await db.orders.find_one({"id": order_id}, {"_id": 0})
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    if isinstance(order['created_at'], str):
        order['created_at'] = datetime.fromisoformat(order['created_at'])
    if order.get('estimated_delivery') and isinstance(order['estimated_delivery'], str):
        order['estimated_delivery'] = datetime.fromisoformat(order['estimated_delivery'])
    return order

@api_router.put("/orders/{order_id}")
async def update_order(order_id: str, update_data: dict, current_user: dict = Depends(get_current_user)):
    result = await db.orders.update_one({"id": order_id}, {"$set": update_data})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Order not found")
    return {"message": "Order updated successfully"}

@api_router.delete("/orders/{order_id}")
async def delete_order(order_id: str, current_user: dict = Depends(get_current_user)):
    result = await db.orders.delete_one({"id": order_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Order not found")
    return {"message": "Order deleted successfully"}

# ===== CARRIERS =====

@api_router.post("/carriers", response_model=Carrier)
async def create_carrier(carrier_data: CarrierCreate, current_user: dict = Depends(get_current_user)):
    carrier = Carrier(**carrier_data.model_dump())
    doc = carrier.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.carriers.insert_one(doc)
    return carrier

@api_router.get("/carriers", response_model=List[Carrier])
async def get_carriers(current_user: dict = Depends(get_current_user)):
    carriers = await db.carriers.find({}, {"_id": 0}).to_list(1000)
    for carrier in carriers:
        if isinstance(carrier['created_at'], str):
            carrier['created_at'] = datetime.fromisoformat(carrier['created_at'])
    return carriers

@api_router.get("/carriers/{carrier_id}", response_model=Carrier)
async def get_carrier(carrier_id: str, current_user: dict = Depends(get_current_user)):
    carrier = await db.carriers.find_one({"id": carrier_id}, {"_id": 0})
    if not carrier:
        raise HTTPException(status_code=404, detail="Carrier not found")
    if isinstance(carrier['created_at'], str):
        carrier['created_at'] = datetime.fromisoformat(carrier['created_at'])
    return carrier

@api_router.put("/carriers/{carrier_id}")
async def update_carrier(carrier_id: str, update_data: dict, current_user: dict = Depends(get_current_user)):
    result = await db.carriers.update_one({"id": carrier_id}, {"$set": update_data})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Carrier not found")
    return {"message": "Carrier updated successfully"}

# ===== VEHICLES =====

@api_router.post("/vehicles", response_model=Vehicle)
async def create_vehicle(vehicle_data: VehicleCreate, current_user: dict = Depends(get_current_user)):
    vehicle = Vehicle(**vehicle_data.model_dump())
    doc = vehicle.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.vehicles.insert_one(doc)
    
    # Update carrier vehicle count
    await db.carriers.update_one(
        {"id": vehicle_data.carrier_id},
        {"$inc": {"vehicle_count": 1}}
    )
    return vehicle

@api_router.get("/vehicles", response_model=List[Vehicle])
async def get_vehicles(current_user: dict = Depends(get_current_user)):
    vehicles = await db.vehicles.find({}, {"_id": 0}).to_list(1000)
    for vehicle in vehicles:
        if isinstance(vehicle['created_at'], str):
            vehicle['created_at'] = datetime.fromisoformat(vehicle['created_at'])
    return vehicles

@api_router.put("/vehicles/{vehicle_id}/location")
async def update_vehicle_location(vehicle_id: str, lat: float, lng: float, current_user: dict = Depends(get_current_user)):
    result = await db.vehicles.update_one(
        {"id": vehicle_id},
        {"$set": {"current_lat": lat, "current_lng": lng}}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    return {"message": "Location updated"}

# ===== CUSTOMERS =====

@api_router.post("/customers", response_model=Customer)
async def create_customer(customer_data: CustomerCreate, current_user: dict = Depends(get_current_user)):
    customer = Customer(**customer_data.model_dump())
    doc = customer.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.customers.insert_one(doc)
    return customer

@api_router.get("/customers", response_model=List[Customer])
async def get_customers(current_user: dict = Depends(get_current_user)):
    customers = await db.customers.find({}, {"_id": 0}).to_list(1000)
    for customer in customers:
        if isinstance(customer['created_at'], str):
            customer['created_at'] = datetime.fromisoformat(customer['created_at'])
    return customers

# ===== ANALYTICS =====

@api_router.get("/analytics/dashboard")
async def get_dashboard_analytics(current_user: dict = Depends(get_current_user)):
    # Get counts
    total_orders = await db.orders.count_documents({})
    active_vehicles = await db.vehicles.count_documents({"status": "in_transit"})
    total_carriers = await db.carriers.count_documents({"status": "active"})
    exceptions = await db.orders.count_documents({"status": "exception"})
    
    # Calculate on-time percentage
    delivered = await db.orders.count_documents({"status": "delivered"})
    on_time_percentage = 94.5  # Mock calculation
    
    # Generate trend data (last 7 days)
    trend_data = []
    for i in range(6, -1, -1):
        date = datetime.now(timezone.utc) - timedelta(days=i)
        date_str = date.strftime("%m/%d")
        trend_data.append({"date": date_str, "orders": 15 + (i * 3)})
    
    # Status distribution
    status_dist = {
        "planned": await db.orders.count_documents({"status": "planned"}),
        "in_transit": await db.orders.count_documents({"status": "in_transit"}),
        "delivered": await db.orders.count_documents({"status": "delivered"}),
        "delayed": await db.orders.count_documents({"status": "delayed"}),
        "exception": await db.orders.count_documents({"status": "exception"})
    }
    
    return {
        "kpis": {
            "total_orders": total_orders,
            "on_time_percentage": on_time_percentage,
            "active_vehicles": active_vehicles,
            "exceptions": exceptions
        },
        "trend_data": trend_data,
        "status_distribution": status_dist
    }

# ===== ROUTE PLANNING =====

@api_router.post("/routes/optimize")
async def optimize_route(route_data: dict, current_user: dict = Depends(get_current_user)):
    # Mock route optimization - in reality, use OpenStreetMap routing service
    stops = route_data.get('stops', [])
    
    # Simple nearest neighbor algorithm (mock)
    optimized_stops = stops  # For now, return as-is
    
    # Calculate mock distance and time
    total_distance = len(stops) * 15  # km
    total_time = len(stops) * 25  # minutes
    
    return {
        "optimized_stops": optimized_stops,
        "total_distance_km": total_distance,
        "total_time_minutes": total_time
    }

# ===== NOTIFICATIONS (MOCK) =====

@api_router.post("/notifications/send")
async def send_notification(notification_data: dict, current_user: dict = Depends(get_current_user)):
    # Mock email/SMS sending
    notification = Notification(
        user_id=notification_data.get('user_id', current_user['user_id']),
        order_id=notification_data.get('order_id'),
        type=notification_data.get('type', 'email'),
        subject=notification_data.get('subject', ''),
        message=notification_data.get('message', ''),
        status='sent'
    )
    
    doc = notification.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.notifications.insert_one(doc)
    
    return {"message": "Notification sent (mock)", "notification_id": notification.id}

@api_router.get("/notifications")
async def get_notifications(current_user: dict = Depends(get_current_user)):
    notifications = await db.notifications.find(
        {"user_id": current_user['user_id']},
        {"_id": 0}
    ).sort("created_at", -1).limit(50).to_list(50)
    
    for notif in notifications:
        if isinstance(notif['created_at'], str):
            notif['created_at'] = datetime.fromisoformat(notif['created_at'])
    
    return notifications

# ===== TRACKING (PUBLIC) =====

@api_router.get("/tracking/{order_id}")
async def track_order(order_id: str):
    # Public endpoint - no auth required
    order = await db.orders.find_one({"id": order_id}, {"_id": 0})
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    # Get vehicle location if assigned
    vehicle_location = None
    if order.get('vehicle_id'):
        vehicle = await db.vehicles.find_one({"id": order['vehicle_id']}, {"_id": 0, "current_lat": 1, "current_lng": 1})
        if vehicle and vehicle.get('current_lat'):
            vehicle_location = {
                "lat": vehicle['current_lat'],
                "lng": vehicle['current_lng']
            }
    
    return {
        "order": order,
        "vehicle_location": vehicle_location
    }

# Include router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
