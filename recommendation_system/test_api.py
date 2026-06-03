import sys
import os
import json

# Add parent directory to path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app import app

def test_api_server():
    print("Initializing Flask test client...")
    app.config['TESTING'] = True
    client = app.test_client()
    
    # 1. Test GET /
    print("Testing GET / ...")
    response_get = client.get('/')
    assert response_get.status_code == 200, "GET / should return 200"
    print("GET / works!")
    
    # 2. Test POST /recommend with valid body
    print("\nTesting POST /recommend with interests...")
    payload = {
        "interests": ["python", "machine-learning"],
        "top_n": 3
    }
    response_post = client.post(
        '/recommend',
        data=json.dumps(payload),
        content_type='application/json'
    )
    assert response_post.status_code == 200, "POST /recommend should return 200"
    data = json.loads(response_post.data)
    assert "recommendations" in data, "Response should contain recommendations key"
    assert len(data['recommendations']) == 3, "Should return 3 recommendations"
    
    # Check details of top recommendation
    top_rec = data['recommendations'][0]
    print(f"Top recommendation: {top_rec['title']} (Match: {int(top_rec['match_percentage']*100)}%)")
    print(f"Overlapping Skills: {top_rec['overlap_skills']}")
    assert top_rec['match_percentage'] > 0, "Top recommendation should match user interests"
    
    # 3. Test POST /recommend with empty interests list
    print("\nTesting POST /recommend with empty interests...")
    payload_empty = {"interests": []}
    response_empty = client.post(
        '/recommend',
        data=json.dumps(payload_empty),
        content_type='application/json'
    )
    assert response_empty.status_code == 200, "Should handle empty interests list cleanly"
    data_empty = json.loads(response_empty.data)
    assert len(data_empty['recommendations']) == 5, "Should fall back to default count of 5"
    assert data_empty['recommendations'][0]['match_percentage'] == 0.0, "Fallback recommendations should have 0% match"
    
    # 4. Test POST /recommend with invalid payload type
    print("\nTesting invalid input validation...")
    payload_invalid = {"interests": "not-a-list"}
    response_invalid = client.post(
        '/recommend',
        data=json.dumps(payload_invalid),
        content_type='application/json'
    )
    assert response_invalid.status_code == 400, "Should return 400 for invalid payload type"
    print("Invalid input validation works (returned 400 as expected)!")
    
    print("\nAll Flask Backend API tests passed successfully!")

if __name__ == '__main__':
    test_api_server()
