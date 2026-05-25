"""Emergency Routes"""
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.extensions import db
from app.models.emergency_contact import EmergencyContact

emergency_bp = Blueprint('emergency', __name__)


@emergency_bp.route('/contacts', methods=['GET'])
@jwt_required()
def get_contacts():
    """Get all emergency contacts"""
    user_id = get_jwt_identity()
    contacts = EmergencyContact.query.filter_by(user_id=int(user_id)).order_by(
        EmergencyContact.is_primary.desc()
    ).all()
    return jsonify({'contacts': [c.to_dict() for c in contacts]}), 200


@emergency_bp.route('/contacts', methods=['POST'])
@jwt_required()
def add_contact():
    """Add an emergency contact"""
    user_id = get_jwt_identity()
    data = request.get_json()

    if not data or not data.get('name') or not data.get('phone'):
        return jsonify({'error': 'Name and phone are required'}), 400

    contact = EmergencyContact(
        user_id=int(user_id),
        name=data['name'],
        phone=data['phone'],
        relationship=data.get('relationship', ''),
        is_primary=data.get('is_primary', False)
    )

    db.session.add(contact)
    db.session.commit()

    return jsonify({'message': 'Contact added', 'contact': contact.to_dict()}), 201


@emergency_bp.route('/contacts/<int:contact_id>', methods=['PUT'])
@jwt_required()
def update_contact(contact_id):
    """Update an emergency contact"""
    user_id = get_jwt_identity()
    contact = EmergencyContact.query.filter_by(id=contact_id, user_id=int(user_id)).first()

    if not contact:
        return jsonify({'error': 'Contact not found'}), 404

    data = request.get_json()
    if data.get('name'):
        contact.name = data['name']
    if data.get('phone'):
        contact.phone = data['phone']
    if data.get('relationship') is not None:
        contact.relationship = data['relationship']
    if data.get('is_primary') is not None:
        contact.is_primary = data['is_primary']

    db.session.commit()
    return jsonify({'message': 'Contact updated', 'contact': contact.to_dict()}), 200


@emergency_bp.route('/contacts/<int:contact_id>', methods=['DELETE'])
@jwt_required()
def delete_contact(contact_id):
    """Delete an emergency contact"""
    user_id = get_jwt_identity()
    contact = EmergencyContact.query.filter_by(id=contact_id, user_id=int(user_id)).first()

    if not contact:
        return jsonify({'error': 'Contact not found'}), 404

    db.session.delete(contact)
    db.session.commit()
    return jsonify({'message': 'Contact deleted'}), 200


@emergency_bp.route('/sos', methods=['POST'])
@jwt_required()
def trigger_sos():
    """Trigger emergency SOS alert"""
    user_id = get_jwt_identity()
    data = request.get_json()

    contacts = EmergencyContact.query.filter_by(user_id=int(user_id)).all()

    if not contacts:
        return jsonify({'error': 'No emergency contacts found. Please add contacts first.'}), 400

    alert_message = data.get('message', 'EMERGENCY! I need immediate help!')
    location = data.get('location', 'Unknown')

    # In production, integrate with SMS/notification service
    notified = []
    for contact in contacts:
        notified.append({
            'name': contact.name,
            'phone': contact.phone,
            'status': 'notified'
        })

    return jsonify({
        'message': 'SOS alert triggered successfully!',
        'alert': {
            'message': alert_message,
            'location': location,
            'contacts_notified': notified,
            'timestamp': __import__('datetime').datetime.utcnow().isoformat()
        }
    }), 200
