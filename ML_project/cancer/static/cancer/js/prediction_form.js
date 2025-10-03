// Initialisation des graphiques et gestion du téléchargement de fichiers JSON

// Fonction pour initialiser la fonctionnalité d'upload de fichier JSON
function initJsonFileUpload() {
    console.log('Initialisation de la fonctionnalité d\'upload JSON');
    const uploadBtn = document.getElementById('uploadJsonBtn');
    const fileInput = document.getElementById('jsonFileUpload');
    
    // Vérifier si les éléments existent
    if (!uploadBtn) {
        console.error('Erreur: Le bouton d\'upload (uploadJsonBtn) n\'a pas été trouvé dans le DOM');
        alert('Erreur: Le bouton d\'upload n\'a pas été trouvé. Contactez l\'administrateur.');
        return;
    }
    
    if (!fileInput) {
        console.error('Erreur: L\'input de fichier (jsonFileUpload) n\'a pas été trouvé dans le DOM');
        alert('Erreur: L\'input de fichier n\'a pas été trouvé. Contactez l\'administrateur.');
        return;
    }
    
    console.log('Eléments du formulaire trouvés, ajout des event listeners');
    
    // Ajouter un event listener pour le changement de fichier
    fileInput.addEventListener('change', function() {
        console.log('Fichier sélectionné:', fileInput.files.length > 0 ? fileInput.files[0].name : 'Aucun');
    });
    
    // Ajouter un event listener pour le clic sur le bouton d'upload
    uploadBtn.addEventListener('click', function(event) {
        console.log('Bouton d\'upload cliqué');
        event.preventDefault(); // Empêcher le comportement par défaut du bouton
        
        if (fileInput.files.length > 0) {
            const file = fileInput.files[0];
            console.log('Lecture du fichier:', file.name, 'Type:', file.type, 'Taille:', file.size, 'bytes');
            
            if (!file.name.toLowerCase().endsWith('.json')) {
                showErrorMessage('Le fichier doit être au format JSON (.json)');
                console.error('Type de fichier incorrect:', file.type);
                return;
            }
            
            const reader = new FileReader();
            
            reader.onload = function(e) {
                console.log('Fichier chargé avec succès, analyse du contenu JSON');
                try {
                    const jsonData = JSON.parse(e.target.result);
                    console.log('Données JSON analysées:', jsonData);
                    populateFormWithJsonData(jsonData);
                    showSuccessMessage('Les données ont été importées avec succès!');
                } catch (error) {
                    showErrorMessage('Erreur lors de l\'analyse du fichier JSON: ' + error.message);
                    console.error('Erreur lors de l\'analyse du fichier JSON:', error);
                }
            };
            
            reader.onerror = function(e) {
                showErrorMessage('Erreur lors de la lecture du fichier: ' + e.target.error);
                console.error('Erreur lors de la lecture du fichier:', e.target.error);
            };
            
            reader.readAsText(file);
        } else {
            showErrorMessage('Veuillez sélectionner un fichier JSON.');
            console.error('Aucun fichier sélectionné');
        }
    });
    
    console.log('Initialisation de l\'upload JSON terminée');
}

// Fonction pour remplir le formulaire avec les données JSON
function populateFormWithJsonData(data) {
    console.log('Début du remplissage du formulaire avec les données JSON');
    
    // Vérifier que les données sont valides
    if (!data || typeof data !== 'object') {
        showErrorMessage('Format de données JSON invalide');
        console.error('Format de données JSON invalide:', data);
        return;
    }
    
    // Mapping des champs JSON vers les IDs des champs du formulaire
    const fieldMapping = {
        'age': 'age',
        'gender': 'gender',
        'total_bilirubin': 'total_bilirubin',
        'direct_bilirubin': 'direct_bilirubin',
        'alkaline_phosphotase': 'alkphos',
        'alamine_aminotransferase': 'sgpt',
        'aspartate_aminotransferase': 'sgot',
        'total_proteins': 'total_proteins',
        'albumin': 'albumin',
        'albumin_and_globulin_ratio': 'ag_ratio'  // Changed from albumin_globulin_ratio to ag_ratio
    };
    
    console.log('Mapping des champs:', fieldMapping);
    
    // Compteur pour vérifier combien de champs ont été remplis
    let fieldsPopulated = 0;
    let missingFields = [];
    
    // Remplir chaque champ du formulaire
    Object.keys(fieldMapping).forEach(jsonField => {
        console.log(`Traitement du champ '${jsonField}' avec la valeur:`, data[jsonField]);
        
        if (data[jsonField] !== undefined) {
            const formFieldId = fieldMapping[jsonField];
            const formField = document.getElementById(formFieldId);
            
            if (formField) {
                console.log(`Remplissage du champ '${formFieldId}' avec la valeur:`, data[jsonField]);
                formField.value = data[jsonField];
                fieldsPopulated++;
                
                // Ajouter une classe pour mettre en évidence les champs remplis
                formField.classList.add('populated-field');
                setTimeout(() => {
                    formField.classList.remove('populated-field');
                }, 2000);
            } else {
                console.error(`Élément du formulaire non trouvé pour l'ID: ${formFieldId}`);
                missingFields.push(formFieldId);
            }
        } else {
            console.warn(`Champ '${jsonField}' non présent dans les données JSON`);
        }
    });
    
    // Afficher un résumé des opérations
    console.log(`Remplissage terminé: ${fieldsPopulated} champs remplis sur ${Object.keys(fieldMapping).length} attendus`);
    
    if (missingFields.length > 0) {
        console.error('Champs non trouvés dans le DOM:', missingFields);
        showErrorMessage(`Certains champs n'ont pas été trouvés dans le formulaire: ${missingFields.join(', ')}`);
    } else if (fieldsPopulated === 0) {
        showErrorMessage('Aucun champ n\'a été rempli. Vérifiez le format de votre fichier JSON.');
    } else if (fieldsPopulated < Object.keys(fieldMapping).length) {
        showWarningMessage(`Attention: Seulement ${fieldsPopulated} champs sur ${Object.keys(fieldMapping).length} ont été remplis.`);
    }
}

// Fonction pour afficher un message de succès
function showSuccessMessage(message) {
    // Créer un élément d'alerte
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success alert-dismissible fade show';
    alertDiv.setAttribute('role', 'alert');
    
    // Contenu de l'alerte
    alertDiv.innerHTML = `
        <div class="d-flex align-items-center">
            <i class="bi bi-check-circle-fill me-2"></i>
            <div>${message}</div>
        </div>
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    
    // Insérer l'alerte avant la section d'upload
    const uploadSection = document.querySelector('.upload-section');
    if (uploadSection && uploadSection.parentNode) {
        uploadSection.parentNode.insertBefore(alertDiv, uploadSection);
    }
    
    // Supprimer l'alerte après 5 secondes
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// Fonction pour afficher un message d'erreur
function showErrorMessage(message) {
    // Créer un élément d'alerte
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-danger alert-dismissible fade show';
    alertDiv.setAttribute('role', 'alert');
    
    // Contenu de l'alerte
    alertDiv.innerHTML = `
        <div class="d-flex align-items-center">
            <i class="bi bi-exclamation-triangle-fill me-2"></i>
            <div>${message}</div>
        </div>
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    
    // Insérer l'alerte avant la section d'upload
    const uploadSection = document.querySelector('.upload-section');
    if (uploadSection && uploadSection.parentNode) {
        uploadSection.parentNode.insertBefore(alertDiv, uploadSection);
    } else {
        // Fallback si la section d'upload n'est pas trouvée
        console.error('Section d\'upload non trouvée, affichage de l\'alerte en haut du formulaire');
        const form = document.querySelector('form');
        if (form) {
            form.insertBefore(alertDiv, form.firstChild);
        } else {
            document.body.insertBefore(alertDiv, document.body.firstChild);
            console.error('Formulaire non trouvé, insertion de l\'alerte au début du body');
        }
    }
    
    // Supprimer l'alerte après 5 secondes
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// Fonction pour afficher un message d'avertissement
function showWarningMessage(message) {
    // Créer un élément d'alerte
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-warning alert-dismissible fade show';
    alertDiv.setAttribute('role', 'alert');
    
    // Contenu de l'alerte
    alertDiv.innerHTML = `
        <div class="d-flex align-items-center">
            <i class="bi bi-exclamation-circle me-2"></i>
            <div>${message}</div>
        </div>
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    
    // Insérer l'alerte avant la section d'upload
    const uploadSection = document.querySelector('.upload-section');
    if (uploadSection && uploadSection.parentNode) {
        uploadSection.parentNode.insertBefore(alertDiv, uploadSection);
    } else {
        // Fallback si la section d'upload n'est pas trouvée
        const form = document.querySelector('form');
        if (form) {
            form.insertBefore(alertDiv, form.firstChild);
        } else {
            document.body.insertBefore(alertDiv, document.body.firstChild);
        }
    }
    
    // Supprimer l'alerte après 5 secondes
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

document.addEventListener('DOMContentLoaded', function() {
    // Initialiser la fonctionnalité d'upload de fichier JSON
    initJsonFileUpload();
    
    // Note: Les graphiques sont maintenant initialisés via initChartsWithData() appelé depuis le template
    // quand les données sont disponibles
});

// Fonction pour initialiser les graphiques avec les données passées depuis le template
function initChartsWithData(chartData) {
    console.log('Initialisation des graphiques avec les données:', chartData);
    
    // Vérifier si les éléments de graphique existent sur la page
    if (!document.getElementById('probabilityChart') && !document.getElementById('radarChart')) {
        console.log('Aucun élément de graphique trouvé sur la page');
        return; // Sortir de la fonction si aucun graphique n'est présent
    }
    
    try {
        // Vérifier si les données sont valides
        if (!chartData || !chartData.barData || !chartData.radarData) {
            console.log('Données de graphique non disponibles ou invalides:', chartData);
            return; // Sortir de la fonction si les données ne sont pas disponibles
        }
        
        // Utiliser directement les objets JavaScript
        var barData = chartData.barData;
        var radarData = chartData.radarData;
        
        // Graphique à barres pour les probabilités
        if (document.getElementById('probabilityChart')) {
            var probabilityCtx = document.getElementById('probabilityChart').getContext('2d');
            var probabilityChart = new Chart(probabilityCtx, {
                type: 'bar',
                data: {
                    labels: barData.labels,
                    datasets: [{
                        label: 'Probabilité (%)',
                        data: barData.values,
                        backgroundColor: ['rgba(25, 135, 84, 0.8)', 'rgba(220, 53, 69, 0.8)'],
                        borderColor: ['#198754', '#dc3545'],
                        borderWidth: 2,
                        borderRadius: 6,
                        hoverBackgroundColor: ['rgba(25, 135, 84, 1)', 'rgba(220, 53, 69, 1)'],
                        hoverBorderWidth: 3
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    animation: {
                        duration: 1500,
                        easing: 'easeOutQuart'
                    },
                    plugins: {
                        legend: {
                            display: true,
                            position: 'top',
                            labels: {
                                font: {
                                    size: 14,
                                    weight: 'bold'
                                },
                                padding: 20
                            }
                        },
                        tooltip: {
                            backgroundColor: 'rgba(0, 0, 0, 0.8)',
                            padding: 15,
                            titleFont: {
                                size: 16
                            },
                            bodyFont: {
                                size: 14
                            },
                            displayColors: false,
                            callbacks: {
                                label: function(context) {
                                    return context.dataset.label + ': ' + context.raw + '%';
                                }
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            max: 100,
                            grid: {
                                color: 'rgba(200, 200, 200, 0.2)'
                            },
                            ticks: {
                                font: {
                                    size: 12
                                }
                            },
                            title: {
                                display: true,
                                text: 'Probabilité (%)',
                                font: {
                                    size: 14,
                                    weight: 'bold'
                                },
                                padding: {top: 10, bottom: 10}
                            }
                        },
                        x: {
                            grid: {
                                display: false
                            },
                            ticks: {
                                font: {
                                    size: 12,
                                    weight: 'bold'
                                }
                            }
                        }
                    }
                }
            });
        }
        
        // Définir les valeurs maximales pour normalisation
        var maxValues = {
            'Âge': 100,
            'Genre': 1,
            'Bilirubine Totale': 5,
            'Bilirubine Directe': 2,
            'Phosphatase Alcaline': 500,
            'SGPT': 200,
            'SGOT': 200,
            'Protéines Totales': 10,
            'Albumine': 6,
            'Ratio A/G': 2.5
        };
        
        // Normaliser les valeurs pour le graphique radar
        var normalizedValues = [];
        for (var i = 0; i < radarData.values.length; i++) {
            var value = radarData.values[i];
            var featureName = radarData.labels[i];
            var maxValue = maxValues[featureName] || 100;
            normalizedValues.push((value / maxValue) * 100);
        }
        
        // Graphique radar pour les paramètres
        if (document.getElementById('radarChart')) {
            var radarCtx = document.getElementById('radarChart').getContext('2d');
            var radarChart = new Chart(radarCtx, {
                type: 'radar',
                data: {
                    labels: radarData.labels,
                    datasets: [{
                        label: 'Paramètres du Patient',
                        data: normalizedValues,
                        backgroundColor: 'rgba(54, 162, 235, 0.3)',
                        borderColor: 'rgb(54, 162, 235)',
                        borderWidth: 2,
                        pointBackgroundColor: 'rgb(54, 162, 235)',
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: 'rgb(54, 162, 235)',
                        pointRadius: 5,
                        pointHoverRadius: 7,
                        pointBorderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    animation: {
                        duration: 1500,
                        easing: 'easeOutQuart'
                    },
                    plugins: {
                        legend: {
                            display: true,
                            position: 'top',
                            labels: {
                                font: {
                                    size: 14,
                                    weight: 'bold'
                                },
                                padding: 20
                            }
                        },
                        tooltip: {
                            backgroundColor: 'rgba(0, 0, 0, 0.8)',
                            padding: 15,
                            titleFont: {
                                size: 16
                            },
                            bodyFont: {
                                size: 14
                            },
                            callbacks: {
                                label: function(context) {
                                    // Get the original value before normalization
                                    const featureName = context.label;
                                    const featureIndex = radarData.labels.indexOf(featureName);
                                    const originalValue = radarData.values[featureIndex];
                                    return context.dataset.label + ': ' + originalValue;
                                }
                            }
                        }
                    },
                    scales: {
                        r: {
                            angleLines: {
                                display: true,
                                color: 'rgba(200, 200, 200, 0.3)'
                            },
                            grid: {
                                color: 'rgba(200, 200, 200, 0.3)'
                            },
                            suggestedMin: 0,
                            suggestedMax: 100,
                            ticks: {
                                backdropColor: 'transparent',
                                font: {
                                    size: 12
                                }
                            },
                            pointLabels: {
                                font: {
                                    size: 13,
                                    weight: 'bold'
                                }
                            }
                        }
                    }
                }
            });
        }
    } catch (error) {
        console.error('Erreur lors de l\'initialisation des graphiques:', error);
    }
}