from flask import Blueprint, request, jsonify
from models import db, Order, OrderItem, Product, Customer
from schemas import order_schema, orders_schema

bp = Blueprint('orders', __name__, url_prefix='/api/orders')

@bp.route('', methods=['POST'])
def create_order():
    try:
        data = request.get_json()
        customer_id = data.get('customer_id')
        items = data.get('items', [])
        
        customer = Customer.query.get(customer_id)
        if not customer:
            return jsonify({'detail': 'Customer not found'}), 404
        
        if not items:
            return jsonify({'detail': 'Order must have at least one item'}), 400
        
        total_amount = 0
        order_items = []
        
        for item in items:
            product = Product.query.get(item.get('product_id'))
            if not product:
                return jsonify({'detail': f"Product {item.get('product_id')} not found"}), 404
            
            quantity = item.get('quantity')
            if product.quantity < quantity:
                return jsonify({
                    'detail': f'Insufficient stock for product {product.name}. Available: {product.quantity}'
                }), 400
            
            product.quantity -= quantity
            item_total = product.price * quantity
            total_amount += item_total
            
            order_item = OrderItem(
                product_id=product.id,
                quantity=quantity,
                unit_price=product.price
            )
            order_items.append(order_item)
        
        order = Order(
            customer_id=customer_id,
            total_amount=total_amount,
            items=order_items
        )
        db.session.add(order)
        db.session.commit()
        return jsonify(order_schema.dump(order)), 201
    except KeyError as e:
        return jsonify({'detail': f'Missing field: {str(e)}'}), 400
    except Exception as e:
        db.session.rollback()
        return jsonify({'detail': str(e)}), 500

@bp.route('', methods=['GET'])
def get_orders():
    try:
        skip = request.args.get('skip', 0, type=int)
        limit = request.args.get('limit', 100, type=int)
        orders = Order.query.offset(skip).limit(limit).all()
        return jsonify(orders_schema.dump(orders)), 200
    except Exception as e:
        return jsonify({'detail': str(e)}), 500

@bp.route('/<int:order_id>', methods=['GET'])
def get_order(order_id):
    try:
        order = Order.query.get(order_id)
        if not order:
            return jsonify({'detail': 'Order not found'}), 404
        return jsonify(order_schema.dump(order)), 200
    except Exception as e:
        return jsonify({'detail': str(e)}), 500

@bp.route('/<int:order_id>', methods=['DELETE'])
def delete_order(order_id):
    try:
        order = Order.query.get(order_id)
        if not order:
            return jsonify({'detail': 'Order not found'}), 404
        
        for item in order.items:
            product = Product.query.get(item.product_id)
            if product:
                product.quantity += item.quantity
        
        db.session.delete(order)
        db.session.commit()
        return '', 204
    except Exception as e:
        db.session.rollback()
        return jsonify({'detail': str(e)}), 500
