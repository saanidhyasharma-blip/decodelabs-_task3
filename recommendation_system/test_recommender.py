import sys
import os

# Add parent directory to path to allow imports
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from recommendation_engine.recommender import CourseRecommender

def print_recommendations(interests, recs):
    print("=" * 60)
    print(f"User Interests: {interests}")
    print("=" * 60)
    for i, rec in enumerate(recs, 1):
        match_pct = int(rec['match_percentage'] * 100)
        print(f"{i}. {rec['title']} [{rec['category']}]")
        print(f"   Match Score: {match_pct}% | Difficulty: {rec['difficulty']} | Rating: {rec['rating']}")
        print(f"   Overlap: {rec['overlap_skills']}")
        print(f"   Reason: {rec['recommendation_reason']}")
        print(f"   Tags: {', '.join(rec['tags'])}")
        print("-" * 60)
    print("\n")

def test_engine():
    print("Initializing Course Recommender...")
    recommender = CourseRecommender()
    
    # Test Case 1: Standard Search
    interests_1 = ["python", "ai", "machine-learning"]
    recs_1 = recommender.recommend(interests_1, top_n=5)
    print_recommendations(interests_1, recs_1)
    
    # Assertions for Case 1
    assert len(recs_1) == 5, "Should return 5 recommendations"
    assert recs_1[0]['match_percentage'] > 0, "Top matches should have a similarity score > 0"
    assert any("ai" in tag for tag in recs_1[0]['tags']) or "ai" in recs_1[0]['title'].lower(), "Top recommendation should match query tags"
    
    # Test Case 2: Empty Interests
    interests_2 = []
    recs_2 = recommender.recommend(interests_2, top_n=3)
    print_recommendations(interests_2, recs_2)
    
    # Assertions for Case 2
    assert len(recs_2) == 3, "Should return 3 default recommendations"
    assert all(r['match_percentage'] == 0.0 for r in recs_2), "Default recommendations should have 0% match score"
    assert recs_2[0]['rating'] >= recs_2[1]['rating'], "Default recommendations should be sorted by rating"
    
    # Test Case 3: No direct keyword match (tests fallback backfilling)
    interests_3 = ["nonexistent-skill-tag"]
    recs_3 = recommender.recommend(interests_3, top_n=4)
    print_recommendations(interests_3, recs_3)
    
    # Assertions for Case 3
    assert len(recs_3) == 4, "Should return 4 recommendations even with no similarity matches"
    
    print("All recommendation engine unit tests passed successfully!")

if __name__ == '__main__':
    test_engine()
