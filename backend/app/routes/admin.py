"""Admin Routes"""
from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.extensions import db
from app.models.user import User
from app.models.medicine import Medicine
from app.models.reminder import Reminder
from app.models.prescription import Prescription

admin_bp = Blueprint('admin', __name__)


def is_admin(user_id):
    user = User.query.get(int(user_id))
    return user and user.role == 'admin'


@admin_bp.route('/users', methods=['GET'])
@jwt_required()
def get_all_users():
    user_id = get_jwt_identity()
    if not is_admin(user_id):
        return jsonify({'error': 'Admin access required'}), 403
    users = User.query.order_by(User.created_at.desc()).all()
    return jsonify({'users': [u.to_dict() for u in users]}), 200


@admin_bp.route('/users/<int:target_id>', methods=['DELETE'])
@jwt_required()
def delete_user(target_id):
    user_id = get_jwt_identity()
    if not is_admin(user_id):
        return jsonify({'error': 'Admin access required'}), 403
    user = User.query.get(target_id)
    if not user:
        return jsonify({'error': 'User not found'}), 404
    if user.id == int(user_id):
        return jsonify({'error': 'Cannot delete yourself'}), 400
    db.session.delete(user)
    db.session.commit()
    return jsonify({'message': 'User deleted'}), 200


@admin_bp.route('/analytics', methods=['GET'])
@jwt_required()
def get_analytics():
    user_id = get_jwt_identity()
    if not is_admin(user_id):
        return jsonify({'error': 'Admin access required'}), 403

    return jsonify({
        'analytics': {
            'total_users': User.query.count(),
            'total_medicines': Medicine.query.count(),
            'total_reminders': Reminder.query.count(),
            'pending_reminders': Reminder.query.filter_by(status='pending').count(),
            'completed_reminders': Reminder.query.filter_by(status='completed').count(),
            'missed_reminders': Reminder.query.filter_by(status='missed').count(),
            'total_prescriptions': Prescription.query.count(),
            'recent_users': [u.to_dict() for u in User.query.order_by(User.created_at.desc()).limit(5).all()]
        }
    }), 200
