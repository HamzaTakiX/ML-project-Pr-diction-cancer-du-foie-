from django.shortcuts import render
import numpy as np
import joblib
import os
import json
from sklearn.preprocessing import StandardScaler

# Définir le chemin absolu vers model.pkl
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_PATH = os.path.join(BASE_DIR, 'cancer', 'ml_model', 'model.pkl')

# Charger le modèle
model = joblib.load(MODEL_PATH)

def home(request):
    # Initialiser les variables
    prediction = None
    error = None
    
    # Si c'est une requête GET, afficher le formulaire vide
    if request.method == 'GET':
        # Forcer l'erreur à None pour les requêtes GET
        return render(request, 'cancer/prediction_form.html', {
            'prediction': None,
            'error': None
        })
    
    # Traiter la soumission du formulaire pour les requêtes POST
    prediction = None

    if request.method == 'POST':
        try:
            # Récupération des valeurs du formulaire
            # Afficher les données reçues pour le débogage
            print('Données reçues:', request.POST)
            
            features = [
                float(request.POST.get('age')),
                float(request.POST.get('gender')),
                float(request.POST.get('total_bilirubin')),
                float(request.POST.get('direct_bilirubin')),
                float(request.POST.get('alkphos')),
                float(request.POST.get('sgpt')),
                float(request.POST.get('sgot')),
                float(request.POST.get('total_proteins')),
                float(request.POST.get('albumin')),
                float(request.POST.get('ag_ratio'))
            ]
            
            # Créer un tableau de features
            features_array = np.array(features).reshape(1, -1)
            
            # Prédiction avec probabilités
            prediction = model.predict(features_array)[0]
            
            # Obtenir les probabilités de prédiction
            prediction_proba = model.predict_proba(features_array)[0]
            probability_percentage = round(max(prediction_proba) * 100, 2)
            
            # Préparer les données pour les visualisations
            feature_names = [
                'Âge', 'Genre', 'Bilirubine Totale', 'Bilirubine Directe',
                'Phosphatase Alcaline', 'SGPT', 'SGOT', 'Protéines Totales',
                'Albumine', 'Ratio A/G'
            ]
            
            # Normaliser les données pour la visualisation et formater pour l'affichage
            feature_values = features.copy()
            
            # Convertir le genre numérique en format lisible (M/F) et formater l'age en entier
            display_values = feature_values.copy()
            display_values[0] = int(feature_values[0])  # Convertir l'age en entier
            display_values[1] = 'M' if int(feature_values[1]) == 1 else 'F'  # Convertir le genre en M/F
            
            # Préparer les données pour le graphique radar
            radar_data = {
                'labels': feature_names,
                'values': feature_values,
            }
            
            # Préparer les données pour le graphique à barres
            bar_data = {
                'labels': ['Pas de risque', 'Risque élevé'],
                'values': [round(prediction_proba[0] * 100, 2), round(prediction_proba[1] * 100, 2)]
            }
        except (ValueError, TypeError) as e:
            error = f"Veuillez vérifier que tous les champs sont correctement remplis. Erreur: {str(e)}"
            print(f"ValueError ou TypeError: {str(e)}")
            prediction = None
        except Exception as e:
            error = f"Une erreur s'est produite lors de la prédiction. Erreur: {str(e)}"
            print(f"Exception: {str(e)}")
            prediction = None

    # Renvoyer directement la réponse avec les variables
    context = {
        'prediction': prediction,
        'error': error
    }
    
    # Ajouter les données de visualisation si une prédiction a été faite
    if prediction is not None:
        context.update({
            'probability_percentage': probability_percentage,
            'radar_data': json.dumps(radar_data),
            'bar_data': json.dumps(bar_data),
            'feature_names': feature_names,
            'feature_values': feature_values,
            'display_values': display_values
        })
    
    return render(request, 'cancer/prediction_form.html', context)
