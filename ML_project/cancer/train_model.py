import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
import joblib
import os

# Définir le chemin absolu vers les fichiers
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATASET_PATH = os.path.join(BASE_DIR, 'data', 'liver_patient_balanced.csv')  # Chemin vers le dataset équilibré
MODEL_OUTPUT_PATH = os.path.join(BASE_DIR, 'ml_model', 'model.pkl')

print(f"Chargement du dataset équilibré: {DATASET_PATH}")

# Charger le dataset équilibré
df = pd.read_csv(DATASET_PATH)

# Afficher des informations sur le dataset
print(f"Dimensions du dataset: {df.shape}")
print("Répartition des classes:")
if 'Dataset' in df.columns:
    print(df['Dataset'].value_counts())

# Prétraitement minimal
df = df.dropna()
print(f"Dimensions après suppression des valeurs manquantes: {df.shape}")

# Conversion du genre si nécessaire
if 'Gender' in df.columns and df['Gender'].dtype == 'object':
    print("Conversion de la colonne Gender")
    df['Gender'] = df['Gender'].map({'Male': 1, 'Female': 0})

# Features et cible
X = df[['Age', 'Gender', 'Total_Bilirubin', 'Direct_Bilirubin', 'Alkaline_Phosphotase',
        'Alamine_Aminotransferase', 'Aspartate_Aminotransferase', 'Total_Protiens',
        'Albumin', 'Albumin_and_Globulin_Ratio']]
y = df['Dataset']  # colonne 1 = malade, 2 = sain

# Modifier y pour 0/1 si nécessaire
if y.max() > 1:
    print("Conversion des valeurs cibles: 1 = malade, 0 = sain")
    y = y.map({1: 1, 2: 0})

# Split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
print(f"Données d'entraînement: {X_train.shape[0]} échantillons")
print(f"Données de test: {X_test.shape[0]} échantillons")

# Entraînement
print("Entraînement du modèle RandomForest...")
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# Évaluation
train_score = model.score(X_train, y_train)
test_score = model.score(X_test, y_test)
print(f"Précision sur les données d'entraînement: {train_score:.4f}")
print(f"Précision sur les données de test: {test_score:.4f}")

# Sauvegarde
print(f"Sauvegarde du modèle dans: {MODEL_OUTPUT_PATH}")
os.makedirs(os.path.dirname(MODEL_OUTPUT_PATH), exist_ok=True)
joblib.dump(model, MODEL_OUTPUT_PATH)

print("Modèle entraîné et sauvegardé avec succès!")
