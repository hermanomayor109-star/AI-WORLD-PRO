AI WORLD PRO — VERSION 1.0
==========================

CONTENU
- Application Web responsive.
- Installable comme PWA sur Android et iPhone (via navigateur compatible).
- Recherche et filtres par catégorie.
- Favoris enregistrés sur l'appareil.
- Liens directs vers les sites officiels des outils.
- Interface de base mise en cache pour une consultation hors ligne après le premier chargement.

IMPORTANT SUR LA GRATUITE
AI WORLD PRO ne demande aucun abonnement dans cette version.
Les services listés sont des services tiers. Certains proposent un accès gratuit limité,
d'autres peuvent demander un compte, appliquer des quotas ou proposer des options payantes.
Les conditions peuvent changer. Vérifie toujours les conditions du fournisseur.

OUVRIR SUR UN ORDINATEUR
1. Extrais le ZIP.
2. Ouvre le dossier AI-WORLD-PRO.
3. Pour un test simple, ouvre index.html dans un navigateur.
   (Le mode installation PWA et le cache hors ligne demandent un hébergement HTTPS ou un serveur local.)
4. Pour un test PWA local avec Python installé, ouvre un terminal dans le dossier et lance :
   python -m http.server 8000
   Puis visite http://localhost:8000

PUBLIER GRATUITEMENT
Tu peux publier le dossier sur un hébergeur statique gratuit comme GitHub Pages ou Cloudflare Pages.
Une fois publié en HTTPS, ouvre le lien sur Android/iPhone puis utilise le menu du navigateur
« Installer l'application » ou « Ajouter à l'écran d'accueil » selon l'appareil.

LIMITES DE CETTE VERSION
- Les boutons ouvrent les sites officiels dans un nouvel onglet.
- Elle ne fusionne pas les conversations de plusieurs IA dans une seule fenêtre.
- Elle ne contourne pas les comptes, quotas ou conditions des fournisseurs.
- Aucune clé API ni serveur payant n'est nécessaire pour cette première version.

FICHIERS
index.html       Structure de l'application
styles.css       Design et affichage mobile/ordinateur
app.js           Catalogue, recherche, catégories et favoris
manifest.webmanifest  Paramètres d'installation PWA
sw.js            Cache hors ligne
icons/icon.svg   Icône de l'application
