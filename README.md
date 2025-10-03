# Prédiction Cancer du Foie - Application Web Django

## Description du Projet

Cette application web utilise l'intelligence artificielle pour évaluer le risque de cancer du foie à partir de données cliniques. Le système analyse plusieurs paramètres médicaux et fournit une prédiction sur le risque de cancer du foie, accompagnée de visualisations pour faciliter l'interprétation des résultats.

## Structure du Projet

```
ML_project/
├── cancer/                      # Application Django principale
│   ├── data/                    # Données brutes
│   │   └── liver_patient.csv    # Dataset original
│   ├── liver_patient_balanced.csv # Dataset équilibré pour l'entraînement
│   ├── ml_model/               # Modèle ML entraîné
│   │   └── model.pkl           # Modèle RandomForest sauvegardé
│   ├── template/               # Templates HTML (structure non-standard)
│   │   └── cancer/             # Templates spécifiques à l'application
│   │       ├── base.html       # Template de base avec structure commune
│   │       └── prediction_form.html # Formulaire de prédiction
│   ├── __init__.py
│   ├── admin.py                # Configuration de l'interface d'administration
│   ├── apps.py                 # Configuration de l'application
│   ├── models.py               # Modèles de données
│   ├── tests.py                # Tests unitaires
│   ├── train_model.py          # Script d'entraînement du modèle ML
│   ├── urls.py                 # Configuration des URLs
│   └── views.py                # Vues et logique de l'application
├── ML_project/                 # Configuration du projet Django
│   ├── __init__.py
│   ├── asgi.py                 # Configuration ASGI pour déploiement
│   ├── settings.py             # Paramètres du projet
│   ├── urls.py                 # URLs du projet
│   └── wsgi.py                 # Configuration WSGI pour déploiement
├── db.sqlite3                  # Base de données SQLite
├── manage.py                   # Script de gestion Django
└── requirements.txt            # Dépendances du projet
```

## Technologies Utilisées

### Backend
- **Django** : Framework web Python pour le développement rapide d'applications sécurisées
- **Python 3** : Langage de programmation principal

### Frontend
- **HTML/CSS** : Structure et style des pages web
- **Bootstrap 5** : Framework CSS pour une interface responsive et moderne
- **Chart.js** : Bibliothèque JavaScript pour les visualisations de données
- **Bootstrap Icons** : Icônes utilisées dans l'interface

### Machine Learning
- **scikit-learn** : Bibliothèque pour l'apprentissage automatique
  - **RandomForestClassifier** : Algorithme d'ensemble utilisé pour la classification
- **pandas** : Manipulation et analyse des données
- **numpy** : Calculs numériques
- **joblib** : Persistance des modèles ML

## Modèle de Machine Learning

### Données d'Entrée
Le modèle utilise les paramètres suivants pour la prédiction :

1. **Données Démographiques**
   - Âge du patient
   - Genre (Homme/Femme)

2. **Bilirubine**
   - Bilirubine Totale
   - Bilirubine Directe

3. **Enzymes Hépatiques**
   - Phosphatase Alcaline
   - ALAT (SGPT - Alamine Aminotransferase)
   - ASAT (SGOT - Aspartate Aminotransferase)

4. **Protéines**
   - Protéines Totales
   - Albumine
   - Ratio Albumine/Globuline

### Algorithme
- **RandomForestClassifier** : Un algorithme d'ensemble qui utilise plusieurs arbres de décision pour améliorer la précision et contrôler le sur-apprentissage.
- **Paramètres** : 
  - 100 arbres (n_estimators=100)
  - random_state=42 (pour la reproductibilité des résultats)
- **Fonctionnement** : 
  - Crée plusieurs arbres de décision sur des sous-échantillons aléatoires des données
  - Utilise le "bagging" (Bootstrap Aggregating) pour réduire la variance
  - Combine les prédictions de tous les arbres par vote majoritaire
- **Avantages** :
  - Robuste au sur-apprentissage
  - Gère bien les données non linéaires
  - Fournit des mesures d'importance des caractéristiques
  - Performant sur des données de haute dimension
- **Prétraitement** : Suppression des valeurs manquantes et conversion des variables catégorielles

### Évaluation
Le modèle est évalué sur un ensemble de test (20% des données) pour mesurer sa précision.

## Fonctionnalités de l'Application

1. **Formulaire de Prédiction**
   - Interface pour saisir les paramètres médicaux du patient
   - Validation des données côté client et serveur

2. **Visualisations**
   - Graphique radar montrant les valeurs des paramètres du patient
   - Graphique à barres montrant les probabilités de prédiction

3. **Résultats de Prédiction**
   - Affichage clair du résultat (risque élevé ou faible)
   - Pourcentage de confiance dans la prédiction
   - Tableau récapitulatif des valeurs saisies

4. **Interface Responsive**
   - Conception adaptée aux appareils mobiles et de bureau

## Installation et Exécution

1. **Cloner le dépôt**
   ```
   git clone <URL_du_dépôt>
   cd ML_project
   ```

2. **Créer un environnement virtuel**
   ```
   python -m venv env
   source env/bin/activate  # Sur Windows: env\Scripts\activate
   ```

3. **Installer les dépendances**
   ```
   pip install -r requirements.txt
   ```

4. **Entraîner le modèle (si nécessaire)**
   ```
   python cancer/train_model.py
   ```

5. **Lancer le serveur de développement**
   ```
   python manage.py runserver
   ```

6. **Accéder à l'application**
   Ouvrir un navigateur et accéder à `http://127.0.0.1:8000/`

## Particularités Techniques

- **Structure des Templates** : Les templates sont situés dans `cancer/template/cancer/` au lieu du chemin standard Django `cancer/templates/cancer/`
- **Modèle ML Préentraîné** : Le modèle RandomForest est préentraîné et sauvegardé avec joblib
- **Dataset Équilibré** : Utilisation d'un dataset équilibré pour améliorer les performances du modèle

## Perspectives d'Amélioration

1. **Ajout de Fonctionnalités**
   - Historique des prédictions
   - Exportation des résultats en PDF
   - Intégration d'un chatbot assistant (mentionné dans la navigation)

2. **Améliorations Techniques**
   - Implémentation de tests plus complets
   - Optimisation des performances du modèle
   - Déploiement sur un serveur de production

3. **Améliorations UX/UI**
   - Ajout de tutoriels interactifs
   - Personnalisation des rapports

## Auteurs

- Développé par [Votre Nom]

## Licence

Ce projet est sous licence [Spécifier la licence]
