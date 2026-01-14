# 🏥 TéléMédecine Pro - Site Static

Site web statique professionnel pour la plateforme de télémédecine, avec interface adaptative pour médecins et patients.

## 🎯 Fonctionnalités

### Pour les Médecins
- **Consultation Médicale** : Consultations vidéo sécurisées
- **Gestion Dossiers** : Accès aux dossiers médicaux complets  
- **Planning** : Gestion intelligente des rendez-vous

### Pour les Patients
- **Réservation** : Prise de rendez-vous simplifiée
- **Consultation Vidéo** : Soins à distance
- **Paiement** : Système de paiement sécurisé
- **Suivi Médical** : Historique et évolution santé
- **Ordonnances** : Gestion des prescriptions numériques
- **Rappels** : Notifications automatiques

## 🚀 Démarrage Rapide

### Installation
```bash
npm install
```

### Développement
```bash
# Compilation SCSS en mode watch
npm run sass:watch

# Compilation ponctuelle
npm run sass:build
```

### Structure du Projet
```
├── index.html          # Page principale
├── css/                # Fichiers CSS compilés
├── scss/               # Sources SCSS
│   ├── styles.scss     # Styles principaux
│   ├── bootstrap.scss  # Configuration Bootstrap
│   ├── animate.scss    # Animations
│   └── fontawesome.scss # Icônes
├── js/
│   └── script.js       # Logique JavaScript
└── webfonts/           # Polices d'icônes
```

## 🎨 Design System

### Palette Médecin
- **Primaire** : `#00b7a9` (Vert médical)
- **Secondaire** : `#4DB6E3` (Bleu ciel)
- **Accent** : `#1565C0` (Bleu foncé)
- **Alerte** : `#E04646` (Rouge médical)

### Palette Patient (Glassmorphism)
- **Primaire** : `#20B2AA` (Teal médical)
- **Accent** : `#fd926e` (Corail)
- **Fond** : `#F8FAFC` (Blanc cassé)
- **Carte** : `rgba(248, 250, 252, .80)` (Glass)

## 🔄 Toggle Médecin/Patient

Le site dispose d'un **switch toggle** dans la navigation permettant de basculer entre :
- **Mode Médecin** : Design professionnel médical
- **Mode Patient** : Interface glassmorphism moderne

## 🌐 Navigation vers l'Application

Les boutons "Commencer l'Expérience" redirigent vers :
```
http://localhost:4200/auth
```

## 📱 Responsive Design

- **Mobile First** : Optimisé pour tous les écrans
- **Animations Fluides** : Transitions CSS et JavaScript
- **Performance** : Chargement optimisé

## 🛠 Technologies Utilisées

- **HTML5** sémantique
- **SCSS/CSS3** avec variables et mixins
- **JavaScript ES6+** moderne
- **Bootstrap 5** pour la grille responsive
- **FontAwesome** pour les icônes
- **Animate.css** pour les animations
- **Google Fonts** (Inter)

## 🎯 Cas d'Usage

Basé sur le diagramme de cas d'utilisation fourni :
- **Médecins** : Consultation, gestion dossiers, rendez-vous
- **Patients** : Réservation, consultation vidéo, paiement, suivi

## 🚀 Déploiement

Le site est prêt pour le déploiement statique sur :
- GitHub Pages
- Netlify
- Vercel
- Serveur web classique

---

**Développé par** : Halloul Nourallah  
**Version** : 1.0.0  
**Licence** : ISC
