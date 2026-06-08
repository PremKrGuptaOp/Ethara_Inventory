from flask import Flask, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)

app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv(
    'DATABASE_URL',
    'postgresql://inventory_user:inventory_password@db:5432/inventory_db'
)
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['JSON_SORT_KEYS'] = False

from models import db
db.init_app(app)
CORS(app)

from routes import products, customers, orders

app.register_blueprint(products.bp)
app.register_blueprint(customers.bp)
app.register_blueprint(orders.bp)

@app.route('/', methods=['GET'])
def read_root():
    return jsonify({
        "message": "Inventory Management API",
        "version": "1.0.0"
    })

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({"status": "ok"})

with app.app_context():
    db.create_all()

if __name__ == '__main__':
    port = int(os.getenv('PORT', 8000))
    app.run(host='0.0.0.0', port=port, debug=True)
