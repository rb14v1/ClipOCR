from flask import Flask, request, jsonify
from flask_cors import CORS
from utils.textract_helper import extract_text_from_image
import os

app = Flask(__name__)
CORS(app)

@app.route('/extract', methods=['POST'])
def extract():
    if 'image' not in request.files:
        return jsonify({'error': 'No file uploaded'}), 400

    file = request.files['image']
    result = extract_text_from_image(file)
    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True)
