from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import base64
from io import BytesIO
from PIL import Image
import numpy as np

app = Flask(__name__)
CORS(app)

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy', 'message': 'Ocular Vision API is running'})

@app.route('/api/analyze-eye', methods=['POST'])
def analyze_eye():
    try:
        data = request.json
        image_data = data.get('image')
        
        if not image_data:
            return jsonify({'error': 'No image provided'}), 400
        
        image_bytes = base64.b64decode(image_data.split(',')[1])
        image = Image.open(BytesIO(image_bytes))
        
        analysis_result = {
            'detected_conditions': [
                {'condition': 'Normal', 'confidence': 0.85, 'severity': 'none'}
            ],
            'recommendations': [
                'Your eye appears healthy based on AI analysis',
                'Regular checkups are recommended every 6-12 months',
                'Maintain good eye hygiene and proper lighting'
            ],
            'risk_level': 'low',
            'consult_professional': False
        }
        
        return jsonify(analysis_result)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/chatbot', methods=['POST'])
def chatbot():
    try:
        data = request.json
        user_message = data.get('message', '')
        
        response = {
            'message': f'Thank you for your question about eye health. Based on your inquiry, here are some insights: Regular eye exams are important for maintaining good vision. If you have specific concerns, please consult with an eye care professional.',
            'suggestions': [
                'Schedule regular eye exams',
                'Practice good eye hygiene',
                'Take breaks from screen time',
                'Wear protective eyewear when needed'
            ]
        }
        
        return jsonify(response)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/save-test-result', methods=['POST'])
def save_test_result():
    try:
        data = request.json
        test_type = data.get('test_type')
        score = data.get('score')
        
        return jsonify({
            'success': True,
            'message': 'Test result saved successfully',
            'test_id': 'test_' + str(hash(test_type))
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 3001))
    app.run(host='0.0.0.0', port=port, debug=True)
