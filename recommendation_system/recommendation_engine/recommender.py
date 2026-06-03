import os
import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

class CourseRecommender:
    def __init__(self, dataset_path=None):
        if dataset_path is None:
            # Default to the same directory as this file
            dir_path = os.path.dirname(os.path.abspath(__file__))
            dataset_path = os.path.join(dir_path, 'dataset.csv')
            
        if not os.path.exists(dataset_path):
            raise FileNotFoundError(f"Dataset not found at {dataset_path}")
            
        self.df = pd.read_csv(dataset_path)
        # Ensure ratings are float and durations are string
        self.df['rating'] = self.df['rating'].astype(float)
        self.df['duration'] = self.df['duration'].astype(str)
        self.df['category'] = self.df['category'].astype(str)
        self.df['difficulty'] = self.df['difficulty'].astype(str)
        
        # Combine text fields for TF-IDF training
        # We give more weight to title and tags by repeating them in the combined document
        self.df['combined_text'] = (
            self.df['title'] + " " + 
            self.df['category'] + " " + 
            self.df['tags'] + " " + 
            self.df['tags'] + " " +  # repeat tags for higher weight
            self.df['description']
        ).str.lower().fillna("")
        
        # Initialize and fit TF-IDF vectorizer
        self.vectorizer = TfidfVectorizer(stop_words='english')
        self.tfidf_matrix = self.vectorizer.fit_transform(self.df['combined_text'])

    def recommend(self, user_interests, top_n=5):
        """
        Recommends courses based on user interests.
        user_interests: list of string tags/keywords
        top_n: number of recommendations to return
        """
        # Clean user interests
        user_interests = [str(interest).strip().lower() for interest in user_interests if str(interest).strip()]
        
        # If no interests provided, return top rated courses
        if not user_interests:
            top_rated = self.df.sort_values(by='rating', ascending=False).head(top_n)
            recommendations = []
            for _, row in top_rated.iterrows():
                recommendations.append({
                    'title': row['title'],
                    'category': row['category'],
                    'difficulty': row['difficulty'],
                    'rating': row['rating'],
                    'duration': row['duration'],
                    'description': row['description'],
                    'tags': row['tags'].split(" ") if isinstance(row['tags'], str) else [],
                    'match_percentage': 0.0,
                    'overlap_skills': [],
                    'recommendation_reason': "Popular, highly-rated course recommended as default."
                })
            return recommendations

        # Vectorize user interests query
        query_str = " ".join(user_interests)
        query_vector = self.vectorizer.transform([query_str])
        
        # Calculate Cosine Similarity
        similarity_scores = cosine_similarity(query_vector, self.tfidf_matrix).flatten()
        
        # Get sorted indices of courses
        sorted_indices = np.argsort(similarity_scores)[::-1]
        
        recommendations = []
        recommended_titles = set()
        
        # Process positive similarity matches
        for idx in sorted_indices:
            score = similarity_scores[idx]
            if score <= 0:
                continue
                
            row = self.df.iloc[idx]
            course_title = row['title']
            
            # Find overlap skills
            course_tags = row['tags'].split(" ") if isinstance(row['tags'], str) else []
            combined_search_source = (row['title'] + " " + row['description'] + " " + row['tags']).lower()
            overlap_skills = [
                interest for interest in user_interests 
                if interest in combined_search_source or any(interest in tag for tag in course_tags)
            ]
            # De-duplicate overlap skills
            overlap_skills = list(set(overlap_skills))
            
            # Build reason
            if overlap_skills:
                skills_str = ", ".join([skill.capitalize() for skill in overlap_skills])
                reason = f"Excellent match for your interest in {skills_str}."
            else:
                reason = f"Aligned with your profile keywords in {row['category']}."
                
            recommendations.append({
                'title': course_title,
                'category': row['category'],
                'difficulty': row['difficulty'],
                'rating': row['rating'],
                'duration': row['duration'],
                'description': row['description'],
                'tags': course_tags,
                'match_percentage': float(score),
                'overlap_skills': overlap_skills,
                'recommendation_reason': reason
            })
            recommended_titles.add(course_title)
            
            if len(recommendations) >= top_n:
                break
                
        # If matches are fewer than top_n, backfill with top-rated courses
        if len(recommendations) < top_n:
            backfill_needed = top_n - len(recommendations)
            # Sort remaining courses by rating descending
            remaining_courses = self.df[~self.df['title'].isin(recommended_titles)].sort_values(by='rating', ascending=False)
            
            for _, row in remaining_courses.head(backfill_needed).iterrows():
                recommendations.append({
                    'title': row['title'],
                    'category': row['category'],
                    'difficulty': row['difficulty'],
                    'rating': row['rating'],
                    'duration': row['duration'],
                    'description': row['description'],
                    'tags': row['tags'].split(" ") if isinstance(row['tags'], str) else [],
                    'match_percentage': 0.0,
                    'overlap_skills': [],
                    'recommendation_reason': f"Highly rated in {row['category']} to complement your learning path."
                })
                
        return recommendations[:top_n]
