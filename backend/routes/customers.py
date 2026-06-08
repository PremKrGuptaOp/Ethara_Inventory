from flask import Blueprint, request, jsonify
from sqlalchemy.exc import IntegrityError
from models import db, Customer
from schemas import customer_schema, customers_schema

bp = Blueprint('customers', __name__, url_prefix='/api/customers')

@bp.route('', methods=['POST'])
def create_customer():
    try:
        data = request.get_json()
        customer = Customer(
            name=data['name'],
            email=data['email'],
            phone=data['phone'],
            address=data.get('address')
        )
        db.session.add(customer)
        db.session.commit()
        return jsonify(customer_schema.dump(customer)), 201
    except IntegrityError:
        db.session.rollback()
        return jsonify({'detail': 'Email already exists'}), 400
    except KeyError as e:
        return jsonify({'detail': f'Missing field: {str(e)}'}), 400
    except Exception as e:
        db.session.rollback()
        return jsonify({'detail': str(e)}), 500

@bp.route('', methods=['GET'])
def get_customers():
    try:
        skip = request.args.get('skip', 0, type=int)
        limit = request.args.get('limit', 100, type=int)
        customers = Customer.query.offset(skip).limit(limit).all()
        return jsonify(customers_schema.dump(customers)), 200
    except Exception as e:
        return jsonify({'detail': str(e)}), 500

@bp.route('/<int:customer_id>', methods=['GET'])
def get_customer(customer_id):
    try:
        customer = Customer.query.get(customer_id)
        if not customer:
            return jsonify({'detail': 'Customer not found'}), 404
        return jsonify(customer_schema.dump(customer)), 200
    except Exception as e:
        return jsonify({'detail': str(e)}), 500

@bp.route('/<int:customer_id>', methods=['DELETE'])
def delete_customer(customer_id):
    try:
        customer = Customer.query.get(customer_id)
        if not customer:
            return jsonify({'detail': 'Customer not found'}), 404
        db.session.delete(customer)
        db.session.commit()
        return '', 204
    except Exception as e:
        db.session.rollback()
        return jsonify({'detail': str(e)}), 500
