import os
import pickle
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score, confusion_matrix, classification_report

# Ensure output directories exist relative to this script
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(SCRIPT_DIR)
MODEL_DIR = SCRIPT_DIR
IMAGES_DIR = os.path.join(PROJECT_DIR, 'static', 'images')

os.makedirs(IMAGES_DIR, exist_ok=True)

def train_and_evaluate():
    print("=== Loading Iris Dataset ===")
    iris = load_iris()
    X = iris.data
    y = iris.target
    feature_names = [name.replace(" (cm)", "").replace(" ", "_") for name in iris.feature_names]
    target_names = iris.target_names

    # Convert to DataFrame for visualization and analysis
    df = pd.DataFrame(X, columns=feature_names)
    df['species'] = [target_names[i] for i in y]

    print(f"Dataset loaded: {X.shape[0]} samples, {X.shape[1]} features.")
    print(f"Classes: {list(target_names)}")

    # 1. Preprocess & Scale (StandardScaler)
    print("\n=== Preprocessing Data ===")
    # Train-test split (80% train, 20% test) with shuffling and stratification
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, shuffle=True, stratify=y
    )

    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)

    # 2. KNN Model Training
    print("\n=== Training KNN Model ===")
    k_default = 5
    knn = KNeighborsClassifier(n_neighbors=k_default)
    knn.fit(X_train_scaled, y_train)
    print(f"KNN Classifier trained with K={k_default}")

    # 3. Model Evaluation
    print("\n=== Evaluating Model ===")
    y_pred = knn.predict(X_test_scaled)
    accuracy = accuracy_score(y_test, y_pred)
    conf_matrix = confusion_matrix(y_test, y_pred)
    class_report = classification_report(y_test, y_pred, target_names=target_names)

    print(f"Accuracy: {accuracy * 100:.2f}%")
    print("\nConfusion Matrix:")
    print(conf_matrix)
    print("\nClassification Report:")
    print(class_report)

    # 4. Model Persistence (Pickle)
    print("\n=== Saving Model and Scaler ===")
    model_path = os.path.join(MODEL_DIR, 'iris_model.pkl')
    scaler_path = os.path.join(MODEL_DIR, 'scaler.pkl')

    with open(model_path, 'wb') as f:
        pickle.dump(knn, f)
    with open(scaler_path, 'wb') as f:
        pickle.dump(scaler, f)

    print(f"Model saved to: {model_path}")
    print(f"Scaler saved to: {scaler_path}")

    # 5. Visualizations
    print("\n=== Generating Visualization Charts ===")
    
    # Configure Matplotlib style for a dark, futuristic look
    plt.style.use('dark_background')
    plt.rcParams['figure.facecolor'] = '#121214'
    plt.rcParams['axes.facecolor'] = '#1a1a24'
    plt.rcParams['text.color'] = '#e2e8f0'
    plt.rcParams['axes.labelcolor'] = '#e2e8f0'
    plt.rcParams['xtick.color'] = '#a0aec0'
    plt.rcParams['ytick.color'] = '#a0aec0'
    plt.rcParams['font.sans-serif'] = 'sans-serif'

    # Color palette matching futuristic theme
    theme_colors = ['#38bdf8', '#a855f7', '#f43f5e'] # Neon Blue, Purple, Pink

    # Chart 1: Dataset Scatter Plot (Petal Length vs Width)
    plt.figure(figsize=(8, 6))
    for i, target in enumerate(target_names):
        subset = df[df['species'] == target]
        plt.scatter(
            subset['petal_length'], 
            subset['petal_width'], 
            label=target.capitalize(), 
            color=theme_colors[i], 
            edgecolor='white', 
            s=80, 
            alpha=0.85
        )
    plt.title('Iris Species Distribution (Petal Dimensions)', fontsize=14, fontweight='bold', pad=15)
    plt.xlabel('Petal Length (cm)', fontsize=12, labelpad=10)
    plt.ylabel('Petal Width (cm)', fontsize=12, labelpad=10)
    plt.grid(True, linestyle='--', alpha=0.2)
    plt.legend(frameon=True, facecolor='#1e1e2f', edgecolor='#2d3748')
    plt.tight_layout()
    scatter_plot_path = os.path.join(IMAGES_DIR, 'dataset_scatter.png')
    plt.savefig(scatter_plot_path, dpi=150, facecolor='#121214')
    plt.close()
    print(f"Saved dataset scatter plot to: {scatter_plot_path}")

    # Chart 2: Confusion Matrix Heatmap
    plt.figure(figsize=(7, 5.5))
    sns.heatmap(
        conf_matrix, 
        annot=True, 
        fmt='d', 
        cmap='plasma', 
        xticklabels=[t.capitalize() for t in target_names], 
        yticklabels=[t.capitalize() for t in target_names],
        cbar=False, 
        annot_kws={'size': 14, 'weight': 'bold'}
    )
    plt.title('Confusion Matrix Heatmap', fontsize=14, fontweight='bold', pad=15)
    plt.xlabel('Predicted Species', fontsize=12, labelpad=10)
    plt.ylabel('True Species', fontsize=12, labelpad=10)
    plt.tight_layout()
    cm_plot_path = os.path.join(IMAGES_DIR, 'confusion_matrix.png')
    plt.savefig(cm_plot_path, dpi=150, facecolor='#121214')
    plt.close()
    print(f"Saved confusion matrix heatmap to: {cm_plot_path}")

    # Chart 3: K-Value Tuning Graph
    k_values = range(1, 16)
    accuracies = []
    
    for k in k_values:
        clf = KNeighborsClassifier(n_neighbors=k)
        clf.fit(X_train_scaled, y_train)
        y_p = clf.predict(X_test_scaled)
        accuracies.append(accuracy_score(y_test, y_p))

    plt.figure(figsize=(8, 5))
    plt.plot(k_values, accuracies, marker='o', color='#38bdf8', linewidth=2.5, markersize=8, markerfacecolor='#a855f7')
    plt.title('KNN Accuracy vs. Number of Neighbors (K)', fontsize=14, fontweight='bold', pad=15)
    plt.xlabel('Number of Neighbors (K)', fontsize=12, labelpad=10)
    plt.ylabel('Test Accuracy', fontsize=12, labelpad=10)
    plt.xticks(k_values)
    plt.ylim(0.8, 1.02)
    plt.grid(True, linestyle='--', alpha=0.2)
    plt.tight_layout()
    tuning_plot_path = os.path.join(IMAGES_DIR, 'k_tuning_graph.png')
    plt.savefig(tuning_plot_path, dpi=150, facecolor='#121214')
    plt.close()
    print(f"Saved K-value tuning graph to: {tuning_plot_path}")

    print("\n=== Pipeline Complete ===")

if __name__ == "__main__":
    train_and_evaluate()
