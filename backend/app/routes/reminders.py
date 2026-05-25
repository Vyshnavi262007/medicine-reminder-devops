"""Reminder Routes"""
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from datetime import datetime
from app.extensions import db
from app.models.reminder import Reminder
from app.models.medicine import Medicine

reminders_bp = Blueprint('reminders', __name__)


@reminders_bp.route('', methods=['GET'])
@jwt_required()
def get_reminders():
    """Get all reminders for current user"""
    user_id = get_jwt_identity()
    status = request.args.get('status', None)

    query = Reminder.query.filter_by(user_id=int(user_id))
    if status:
        query = query.filter_by(status=status)

    reminders = query.order_by(Reminder.reminder_time.desc()).all()
    return jsonify({'reminders': [r.to_dict() for r in reminders]}), 200


@reminders_bp.route('', methods=['POST'])
@jwt_required()
def create_reminder():
    """Create a new reminder"""
    user_id = get_jwt_identity()
    data = request.get_json()

    if not data or not data.get('medicine_id') or not data.get('reminder_time'):
        return jsonify({'error': 'Medicine ID and reminder time are required'}), 400

    medicine = Medicine.query.filter_by(id=data['medicine_id'], user_id=int(user_id)).first()
    if not medicine:
        return jsonify({'error': 'Medicine not found'}), 404

    reminder = Reminder(
        user_id=int(user_id),
        medicine_id=data['medicine_id'],
        reminder_time=datetime.fromisoformat(data['reminder_time']),
        notes=data.get('notes', ''),
        status='pending'
    )

    db.session.add(reminder)
    db.session.commit()

    return jsonify({'message': 'Reminder created', 'reminder': reminder.to_dict()}), 201


@reminders_bp.route('/upcoming', methods=['GET'])
@jwt_required()
def get_upcoming():
    """Get upcoming reminders"""
    user_id = get_jwt_identity()
    now = datetime.utcnow()

    reminders = Reminder.query.filter(
        Reminder.user_id == int(user_id),
        Reminder.reminder_time >= now,
        Reminder.status == 'pending'
    ).order_by(Reminder.reminder_time.asc()).limit(20).all()

    return jsonify({'reminders': [r.to_dict() for r in reminders]}), 200


@reminders_bp.route('/today', methods=['GET'])
@jwt_required()
def get_today():
    """Get today's reminders"""
    user_id = get_jwt_identity()
    today = datetime.utcnow().date()
    start = datetime.combine(today, datetime.min.time())
    end = datetime.combine(today, datetime.max.time())

    reminders = Reminder.query.filter(
        Reminder.user_id == int(user_id),
        Reminder.reminder_time.between(start, end)
    ).order_by(Reminder.reminder_time.asc()).all()

    return jsonify({'reminders': [r.to_dict() for r in reminders]}), 200


@reminders_bp.route('/stats', methods=['GET'])
@jwt_required()
def get_stats():
    """Get reminder statistics"""
    user_id = get_jwt_identity()

    total = Reminder.query.filter_by(user_id=int(user_id)).count()
    pending = Reminder.query.filter_by(user_id=int(user_id), status='pending').count()
    completed = Reminder.query.filter_by(user_id=int(user_id), status='completed').count()
    missed = Reminder.query.filter_by(user_id=int(user_id), status='missed').count()

    return jsonify({
        'stats': {
            'total': total,
            'pending': pending,
            'completed': completed,
            'missed': missed
        }
    }), 200


@reminders_bp.route('/<int:reminder_id>', methods=['PUT'])
@jwt_required()
def update_reminder(reminder_id):
    """Update a reminder (mark as completed/missed)"""
    user_id = get_jwt_identity()
    reminder = Reminder.query.filter_by(id=reminder_id, user_id=int(user_id)).first()

    if not reminder:
        return jsonify({'error': 'Reminder not found'}), 404

    data = request.get_json()
    if data.get('status'):
        reminder.status = data['status']
    if data.get('notes') is not None:
        reminder.notes = data['notes']
    if data.get('reminder_time'):
        reminder.reminder_time = datetime.fromisoformat(data['reminder_time'])

    db.session.commit()
    return jsonify({'message': 'Reminder updated', 'reminder': reminder.to_dict()}), 200


@reminders_bp.route('/<int:reminder_id>', methods=['DELETE'])
@jwt_required()
def delete_reminder(reminder_id):
    """Delete a reminder"""
    user_id = get_jwt_identity()
    reminder = Reminder.query.filter_by(id=reminder_id, user_id=int(user_id)).first()

    if not reminder:
        return jsonify({'error': 'Reminder not found'}), 404

    db.session.delete(reminder)
    db.session.commit()
    return jsonify({'message': 'Reminder deleted'}), 200
