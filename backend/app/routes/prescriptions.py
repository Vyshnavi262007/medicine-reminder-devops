"""Prescription Routes"""
import os
import uuid
from flask import Blueprint, request, jsonify, send_from_directory, current_app
from flask_jwt_extended import jwt_required, get_jwt_identity
from werkzeug.utils import secure_filename
from app.extensions import db
from app.models.prescription import Prescription

prescriptions_bp = Blueprint('prescriptions', __name__)

ALLOWED_EXTENSIONS = {'pdf', 'png', 'jpg', 'jpeg', 'doc', 'docx'}


def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


@prescriptions_bp.route('', methods=['GET'])
@jwt_required()
def get_prescriptions():
    """Get all prescriptions for current user"""
    user_id = get_jwt_identity()
    prescriptions = Prescription.query.filter_by(user_id=int(user_id)).order_by(
        Prescription.uploaded_at.desc()
    ).all()
    return jsonify({'prescriptions': [p.to_dict() for p in prescriptions]}), 200


@prescriptions_bp.route('', methods=['POST'])
@jwt_required()
def upload_prescription():
    """Upload a prescription file"""
    user_id = get_jwt_identity()

    if 'file' not in request.files:
        return jsonify({'error': 'No file provided'}), 400

    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No file selected'}), 400

    if not allowed_file(file.filename):
        return jsonify({'error': 'File type not allowed. Use: pdf, png, jpg, doc, docx'}), 400

    original_name = secure_filename(file.filename)
    file_ext = original_name.rsplit('.', 1)[1].lower()
    unique_filename = f"{uuid.uuid4().hex}.{file_ext}"

    upload_folder = current_app.config['UPLOAD_FOLDER']
    file.save(os.path.join(upload_folder, unique_filename))

    prescription = Prescription(
        user_id=int(user_id),
        filename=unique_filename,
        original_name=original_name,
        file_type=file_ext,
        doctor_name=request.form.get('doctor_name', ''),
        notes=request.form.get('notes', '')
    )

    db.session.add(prescription)
    db.session.commit()

    return jsonify({
        'message': 'Prescription uploaded successfully',
        'prescription': prescription.to_dict()
    }), 201


@prescriptions_bp.route('/<int:prescription_id>', methods=['GET'])
@jwt_required()
def download_prescription(prescription_id):
    """Download a prescription file"""
    user_id = get_jwt_identity()
    prescription = Prescription.query.filter_by(
        id=prescription_id, user_id=int(user_id)
    ).first()

    if not prescription:
        return jsonify({'error': 'Prescription not found'}), 404

    upload_folder = current_app.config['UPLOAD_FOLDER']
    return send_from_directory(
        upload_folder,
        prescription.filename,
        as_attachment=True,
        download_name=prescription.original_name
    )


@prescriptions_bp.route('/<int:prescription_id>', methods=['DELETE'])
@jwt_required()
def delete_prescription(prescription_id):
    """Delete a prescription"""
    user_id = get_jwt_identity()
    prescription = Prescription.query.filter_by(
        id=prescription_id, user_id=int(user_id)
    ).first()

    if not prescription:
        return jsonify({'error': 'Prescription not found'}), 404

    # Delete file from disk
    upload_folder = current_app.config['UPLOAD_FOLDER']
    filepath = os.path.join(upload_folder, prescription.filename)
    if os.path.exists(filepath):
        os.remove(filepath)

    db.session.delete(prescription)
    db.session.commit()

    return jsonify({'message': 'Prescription deleted'}), 200
