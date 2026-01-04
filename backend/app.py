from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from bson import ObjectId
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)

# MongoDB connection
client = MongoClient('mongodb://localhost:27017/')
db = client['luxe_restaurant']

# Collections
orders = db['orders']
locations = db['locations']
reviews = db['reviews']

# Sample menu
menu = [
    {
        "id": 1,
        "name": "Grilled Salmon",
        "description": "Fresh salmon grilled to perfection with herbs.",
        "price": 25.99,
        "image": "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400",
        "nutrition": {"calories": 350, "protein": 30, "carbs": 5, "fat": 20}
    },
    {
        "id": 2,
        "name": "Beef Steak",
        "description": "Juicy beef steak with garlic butter.",
        "price": 35.99,
        "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400",
        "nutrition": {"calories": 450, "protein": 40, "carbs": 2, "fat": 30}
    },
    {
        "id": 3,
        "name": "Vegetable Pasta",
        "description": "Pasta with seasonal vegetables and olive oil.",
        "price": 18.99,
        "image": "https://imgs.search.brave.com/MhWbARpNZ9TADKE3rkyXwbUosvLDnjhgc-6tPP8nEqE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/YnVkZ2V0Ynl0ZXMu/Y29tL3dwLWNvbnRl/bnQvdXBsb2Fkcy8y/MDIxLzEwLzQtQmVm/b3JlLVNpbW1lcmlu/Zy5qcGc",
        "nutrition": {"calories": 300, "protein": 10, "carbs": 50, "fat": 8}
    },
    {
        "id": 4,
        "name": "Chocolate Cake",
        "description": "Rich chocolate cake with vanilla frosting.",
        "price": 12.99,
        "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
        "nutrition": {"calories": 400, "protein": 5, "carbs": 60, "fat": 18}
    },
    {
        "id": 5,
        "name": "Caesar Salad",
        "description": "Crisp romaine lettuce with Caesar dressing and croutons.",
        "price": 15.99,
        "image": "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400",
        "nutrition": {"calories": 200, "protein": 8, "carbs": 15, "fat": 12}
    },
    {
        "id": 6,
        "name": "Margherita Pizza",
        "description": "Classic pizza with tomato sauce, mozzarella, and basil.",
        "price": 22.99,
        "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
        "nutrition": {"calories": 280, "protein": 12, "carbs": 35, "fat": 10}
    },
    {
        "id": 7,
        "name": "Chicken Curry",
        "description": "Spicy chicken curry with rice and naan.",
        "price": 19.99,
        "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400",
        "nutrition": {"calories": 450, "protein": 25, "carbs": 40, "fat": 20}
    },
    {
        "id": 8,
        "name": "Tiramisu",
        "description": "Italian dessert with coffee-soaked ladyfingers and mascarpone.",
        "price": 14.99,
        "image": "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400",
        "nutrition": {"calories": 320, "protein": 6, "carbs": 30, "fat": 18}
    }
]

@app.route('/menu', methods=['GET'])
def get_menu():
    return jsonify(menu)

@app.route('/order', methods=['POST'])
def place_order():
    data = request.json
    items = data.get('items', [])
    location = data.get('location', {})
    contact = data.get('contact', {})
    scheduled_time = data.get('scheduled_time', None)
    if scheduled_time:
        scheduled_time = datetime.fromisoformat(scheduled_time.replace('Z', '+00:00'))
    
    order = {
        "items": items,
        "location": location,
        "contact": contact,
        "status": "Food is being prepared",
        "scheduled_time": scheduled_time,
        "created_at": datetime.utcnow()
    }
    result = orders.insert_one(order)
    return jsonify({"order_id": str(result.inserted_id)}), 201

@app.route('/order/<order_id>', methods=['GET'])
def get_order_status(order_id):
    order = orders.find_one({"_id": ObjectId(order_id)})
    if order:
        order['_id'] = str(order['_id'])
        return jsonify(order)
    return jsonify({"error": "Order not found"}), 404

@app.route('/reviews', methods=['GET'])
def get_reviews():
    revs = list(reviews.find())
    for rev in revs:
        rev['_id'] = str(rev['_id'])
    return jsonify(revs)

@app.route('/reviews', methods=['POST'])
def add_review():
    data = request.json
    review = {
        "name": data.get('name'),
        "rating": data.get('rating'),
        "comment": data.get('comment'),
        "created_at": datetime.utcnow()
    }
    reviews.insert_one(review)
    return jsonify({"message": "Review added"}), 201

if __name__ == '__main__':
    app.run(debug=True)