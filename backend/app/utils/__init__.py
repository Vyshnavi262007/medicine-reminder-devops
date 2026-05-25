"""Utility Functions and Decorators"""
from functools import wraps
from flask import jsonify
from flask_jwt_extended import get_jwt_identity
from app.models.user import User


def admin_required(fn):
    """Decorator to restrict access to admin users only"""
    @wraps(fn)
    def wrapper(*args, **kwargs):
        user_id = get_jwt_identity()
        user = User.query.get(int(user_id))
        if not user or user.role != 'admin':
            return jsonify({'error': 'Admin access required'}), 403
        return fn(*args, **kwargs)
    return wrapper


def get_current_user():
    """Get the current authenticated user object"""
    user_id = get_jwt_identity()
    return User.query.get(int(user_id))


def success_response(message, data=None, status=200):
    """Standard success response"""
    response = {'message': message}
    if data:
        response.update(data)
    return jsonify(response), status


def error_response(message, status=400):
    """Standard error response"""
    return jsonify({'error': message}), status
