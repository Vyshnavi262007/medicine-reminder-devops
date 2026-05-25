"""Flask Application Factory"""
from flask import Flask
from flask_cors import CORS
from app.extensions import db, jwt, migrate
from app.config import Config


def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    # Initialize extensions
    db.init_app(app)
    jwt.init_app(app)
    migrate.init_app(app, db)
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    # Register blueprints
    from app.routes.auth import auth_bp
    from app.routes.medicines import medicines_bp
    from app.routes.reminders import reminders_bp
    from app.routes.emergency import emergency_bp
    from app.routes.prescriptions import prescriptions_bp
    from app.routes.admin import admin_bp
    from app.routes.chatbot import chatbot_bp

    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(medicines_bp, url_prefix='/api/medicines')
    app.register_blueprint(reminders_bp, url_prefix='/api/reminders')
    app.register_blueprint(emergency_bp, url_prefix='/api/emergency')
    app.register_blueprint(prescriptions_bp, url_prefix='/api/prescriptions')
    app.register_blueprint(admin_bp, url_prefix='/api/admin')
    app.register_blueprint(chatbot_bp, url_prefix='/api/chatbot')

    # Create tables
    with app.app_context():
        from app.models import user, medicine, reminder, emergency_contact, prescription
        db.create_all()

    # Create uploads directory
    import os
    os.makedirs(app.config.get('UPLOAD_FOLDER', 'uploads'), exist_ok=True)

    # Health check endpoint
    @app.route('/api/health')
    def health_check():
        from flask import jsonify
        return jsonify({'status': 'healthy', 'service': 'MediCare AI Backend'}), 200

    return app
