import os
import sys
from flask import Flask, request, jsonify, render_template

# Add the current directory to Python pathway to ensure correct imports
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from recommendation_engine.recommender import CourseRecommender

app = Flask(
    __name__, 
    static_folder='static',
    template_folder='templates'
)

# Initialize the recommendation engine globally at startup
recommender = CourseRecommender()

@app.route('/')
def home():
    """Serves the main application dashboard."""
    # Serve index.html from templates
    try:
        return render_template('index.html')
    except Exception as e:
        # Fallback if index.html hasn't been built yet during initial setup
        return f"<h3>AI Tech Course Recommendation System API Server</h3><p>Server running. Templates index.html not yet built: {str(e)}</p>"

@app.route('/recommend', methods=['POST'])
def recommend_api():
    """
    Exposes the recommendation engine as a JSON API.
    Expects JSON input:
    {
      "interests": ["python", "ai"],
      "top_n": 5 (optional)
    }
    """
    try:
        data = request.get_json(silent=True)
        if data is None:
            return jsonify({"error": "Malformed JSON or empty request body"}), 400
            
        interests = data.get('interests', [])
        if not isinstance(interests, list):
            return jsonify({"error": "'interests' parameter must be a list of tags"}), 400
            
        top_n = data.get('top_n', 5)
        try:
            top_n = int(top_n)
        except (ValueError, TypeError):
            return jsonify({"error": "'top_n' must be an integer"}), 400
            
        recommendations = recommender.recommend(interests, top_n=top_n)
        return jsonify({"recommendations": recommendations})
        
    except Exception as e:
        app.logger.error(f"Error in recommendation API: {str(e)}")
        return jsonify({"error": "Internal server error occurred", "details": str(e)}), 500

if __name__ == '__main__':
    # Listen on localhost port 5000
    app.run(host='127.0.0.1', port=5000, debug=True)
