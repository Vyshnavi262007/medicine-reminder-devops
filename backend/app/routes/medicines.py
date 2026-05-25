"""Medicine Routes"""
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.extensions import db
from app.models.medicine import Medicine

medicines_bp = Blueprint('medicines', __name__)


@medicines_bp.route('', methods=['GET'])
@jwt_required()
def get_medicines():
    """Get all medicines for current user"""
    user_id = get_jwt_identity()
    medicines = Medicine.query.filter_by(user_id=int(user_id)).order_by(Medicine.created_at.desc()).all()
    return jsonify({'medicines': [m.to_dict() for m in medicines]}), 200


@medicines_bp.route('', methods=['POST'])
@jwt_required()
def create_medicine():
    """Create a new medicine"""
    user_id = get_jwt_identity()
    data = request.get_json()

    if not data or not data.get('name'):
        return jsonify({'error': 'Medicine name is required'}), 400

    from datetime import datetime
    medicine = Medicine(
        user_id=int(user_id),
        name=data['name'],
        dosage=data.get('dosage', ''),
        frequency=data.get('frequency', 'daily'),
        timing=data.get('timing', ''),
        start_date=datetime.strptime(data['start_date'], '%Y-%m-%d').date() if data.get('start_date') else None,
        end_date=datetime.strptime(data['end_date'], '%Y-%m-%d').date() if data.get('end_date') else None,
        notes=data.get('notes', ''),
        is_active=data.get('is_active', True)
    )

    db.session.add(medicine)
    db.session.commit()

    return jsonify({'message': 'Medicine added successfully', 'medicine': medicine.to_dict()}), 201


@medicines_bp.route('/<int:medicine_id>', methods=['GET'])
@jwt_required()
def get_medicine(medicine_id):
    """Get a specific medicine"""
    user_id = get_jwt_identity()
    medicine = Medicine.query.filter_by(id=medicine_id, user_id=int(user_id)).first()

    if not medicine:
        return jsonify({'error': 'Medicine not found'}), 404

    return jsonify({'medicine': medicine.to_dict()}), 200


@medicines_bp.route('/<int:medicine_id>', methods=['PUT'])
@jwt_required()
def update_medicine(medicine_id):
    """Update a medicine"""
    user_id = get_jwt_identity()
    medicine = Medicine.query.filter_by(id=medicine_id, user_id=int(user_id)).first()

    if not medicine:
        return jsonify({'error': 'Medicine not found'}), 404

    data = request.get_json()
    from datetime import datetime

    if data.get('name'):
        medicine.name = data['name']
    if data.get('dosage') is not None:
        medicine.dosage = data['dosage']
    if data.get('frequency'):
        medicine.frequency = data['frequency']
    if data.get('timing') is not None:
        medicine.timing = data['timing']
    if data.get('start_date'):
        medicine.start_date = datetime.strptime(data['start_date'], '%Y-%m-%d').date()
    if data.get('end_date'):
        medicine.end_date = datetime.strptime(data['end_date'], '%Y-%m-%d').date()
    if data.get('notes') is not None:
        medicine.notes = data['notes']
    if data.get('is_active') is not None:
        medicine.is_active = data['is_active']

    db.session.commit()
    return jsonify({'message': 'Medicine updated', 'medicine': medicine.to_dict()}), 200


@medicines_bp.route('/<int:medicine_id>', methods=['DELETE'])
@jwt_required()
def delete_medicine(medicine_id):
    """Delete a medicine"""
    user_id = get_jwt_identity()
    medicine = Medicine.query.filter_by(id=medicine_id, user_id=int(user_id)).first()

    if not medicine:
        return jsonify({'error': 'Medicine not found'}), 404

    db.session.delete(medicine)
    db.session.commit()
    return jsonify({'message': 'Medicine deleted successfully'}), 200
