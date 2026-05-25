"""AI Chatbot Routes"""
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
import random

chatbot_bp = Blueprint('chatbot', __name__)

HEALTH_TIPS = [
    "💧 Stay hydrated! Drink at least 8 glasses of water daily.",
    "🏃 Regular exercise for 30 minutes can improve your heart health.",
    "😴 Aim for 7-9 hours of sleep for optimal health.",
    "🥗 Eat a balanced diet rich in fruits and vegetables.",
    "🧘 Practice meditation or deep breathing to manage stress.",
    "💊 Always take medicines at the same time every day.",
    "🩺 Schedule regular health checkups every 6 months.",
    "🚶 Take short walks after meals to aid digestion.",
    "🍎 An apple a day keeps the doctor away!",
    "☀️ Get 15 minutes of sunlight daily for Vitamin D."
]

RESPONSES = {
    "greeting": [
        "Hello! I'm your AI Health Assistant. How can I help you today? 🏥",
        "Hi there! Ready to help with your health queries. What's on your mind? 💊",
        "Welcome! I can help with medicine info, health tips, and more. Ask away! 🩺"
    ],
    "medicine_info": [
        "💊 Always follow your doctor's prescribed dosage. Never self-medicate.",
        "⏰ Set regular reminders to never miss a dose. Consistency is key!",
        "📋 Keep a medicine diary to track your medications and any side effects.",
        "🚫 Don't stop medication without consulting your doctor, even if you feel better.",
        "💉 Store medicines in a cool, dry place away from sunlight."
    ],
    "fever": [
        "🌡️ For fever: Rest, stay hydrated, and take paracetamol as prescribed. If fever persists beyond 3 days or exceeds 103°F, consult a doctor immediately.",
        "🤒 Monitor your temperature regularly. Lukewarm sponging can help reduce fever."
    ],
    "headache": [
        "🤕 For headaches: Rest in a quiet, dark room. Stay hydrated and try a cold compress. If headaches are frequent, consult a neurologist.",
        "💆 Regular sleep schedule and stress management can help prevent headaches."
    ],
    "cold": [
        "🤧 For cold/flu: Rest, drink warm fluids, and take steam inhalation. Vitamin C can help boost immunity.",
        "🍵 Honey and ginger tea can soothe sore throats. Consult a doctor if symptoms worsen."
    ],
    "diabetes": [
        "🩸 Monitor blood sugar levels regularly. Maintain a balanced diet low in refined sugars.",
        "🏃 Regular exercise helps manage blood sugar. Take medications as prescribed by your doctor."
    ],
    "blood_pressure": [
        "❤️ Monitor BP regularly. Reduce salt intake and maintain a healthy weight.",
        "🧂 DASH diet (rich in fruits, vegetables, whole grains) helps manage blood pressure."
    ],
    "emergency": [
        "🚨 In case of emergency, use the SOS button in the app to alert your emergency contacts immediately!",
        "🏥 For life-threatening emergencies, call your local emergency number (911/112) immediately."
    ],
    "default": [
        "I'm here to help with health-related queries! Try asking about medicines, symptoms, or health tips. 🩺",
        "I can provide information about common health conditions, medicine reminders, and wellness tips. What would you like to know? 💊",
        "For personalized medical advice, please consult your healthcare provider. I can help with general health information! 🏥"
    ]
}

KEYWORDS = {
    "greeting": ["hello", "hi", "hey", "good morning", "good evening", "greetings"],
    "medicine_info": ["medicine", "medication", "drug", "dosage", "pill", "tablet", "capsule", "prescription"],
    "fever": ["fever", "temperature", "hot", "chills"],
    "headache": ["headache", "head pain", "migraine", "head ache"],
    "cold": ["cold", "cough", "flu", "sneeze", "runny nose", "sore throat"],
    "diabetes": ["diabetes", "sugar", "blood sugar", "insulin", "glucose"],
    "blood_pressure": ["blood pressure", "bp", "hypertension", "hypotension"],
    "emergency": ["emergency", "sos", "urgent", "help", "ambulance", "911"]
}


def get_category(message):
    msg = message.lower()
    for category, keywords in KEYWORDS.items():
        for keyword in keywords:
            if keyword in msg:
                return category
    return "default"


@chatbot_bp.route('', methods=['POST'])
@jwt_required()
def chat():
    data = request.get_json()
    if not data or not data.get('message'):
        return jsonify({'error': 'Message is required'}), 400

    user_message = data['message']
    category = get_category(user_message)
    response = random.choice(RESPONSES[category])

    tip = random.choice(HEALTH_TIPS)

    return jsonify({
        'response': response,
        'health_tip': tip,
        'category': category
    }), 200
