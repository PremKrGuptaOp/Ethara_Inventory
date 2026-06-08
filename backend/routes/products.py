from flask import Blueprint, request, jsonify
from sqlalchemy.exc import IntegrityError
from models import db, Product
from schemas import product_schema, products_schema

bp = Blueprint('products', __name__, url_prefix='/api/products')

@bp.route('', methods=['POST'])
def create_product():
    try:
        data = request.get_json()
        product = Product(
            name=data['name'],
            sku=data['sku'],
            price=data['price'],
            quantity=data['quantity'],
            description=data.get('description')
        )
        db.session.add(product)
        db.session.commit()
        return jsonify(product_schema.dump(product)), 201
    except IntegrityError:
        db.session.rollback()
        return jsonify({'detail': 'SKU already exists'}), 400
    except KeyError as e:
        return jsonify({'detail': f'Missing field: {str(e)}'}), 400
    except Exception as e:
        db.session.rollback()
        return jsonify({'detail': str(e)}), 500

@bp.route('', methods=['GET'])
def get_products():
    try:
        skip = request.args.get('skip', 0, type=int)
        limit = request.args.get('limit', 100, type=int)
        products = Product.query.offset(skip).limit(limit).all()
        return jsonify(products_schema.dump(products)), 200
    except Exception as e:
        return jsonify({'detail': str(e)}), 500

@bp.route('/<int:product_id>', methods=['GET'])
def get_product(product_id):
    try:
        product = Product.query.get(product_id)
        if not product:
            return jsonify({'detail': 'Product not found'}), 404
        return jsonify(product_schema.dump(product)), 200
    except Exception as e:
        return jsonify({'detail': str(e)}), 500

@bp.route('/<int:product_id>', methods=['PUT'])
def update_product(product_id):
    try:
        product = Product.query.get(product_id)
        if not product:
            return jsonify({'detail': 'Product not found'}), 404
        
        data = request.get_json()
        if 'name' in data:
            product.name = data['name']
        if 'sku' in data:
            product.sku = data['sku']
        if 'price' in data:
            product.price = data['price']
        if 'quantity' in data:
            product.quantity = data['quantity']
        if 'description' in data:
            product.description = data['description']
        
        db.session.commit()
        return jsonify(product_schema.dump(product)), 200
    except IntegrityError:
        db.session.rollback()
        return jsonify({'detail': 'SKU already exists'}), 400
    except Exception as e:
        db.session.rollback()
        return jsonify({'detail': str(e)}), 500

@bp.route('/<int:product_id>', methods=['DELETE'])
def delete_product(product_id):
    try:
        product = Product.query.get(product_id)
        if not product:
            return jsonify({'detail': 'Product not found'}), 404
        db.session.delete(product)
        db.session.commit()
        return '', 204
    except Exception as e:
        db.session.rollback()
        return jsonify({'detail': str(e)}), 500
