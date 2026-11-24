# ABDO NETTOYAGE ÉCLAT

Ouvrir `index.html` dans un navigateur. HTML, CSS et JavaScript sans compilation. Les icônes sont intégrées au HTML pour fonctionner également en ouverture directe du fichier.

La version mobile conserve la composition du flyer, avec les services en deux colonnes. Le Hero utilise les proportions de la référence ; les garanties, étapes et contact reprennent les blocs du modèle. Les styles mobiles sont dans `css/mobile-flyer.css` et `css/flyer-composition.css`. Chaque service dispose de son bouton WhatsApp. La galerie reste disponible sur bureau.

Pour un aperçu HTTP : `python -m http.server 8000`, puis ouvrir http://localhost:8000.

Les cartes de services sont entièrement cliquables. Sur mobile, elles affichent la photo, l’icône et le titre. Elles ouvrent une fenêtre native avec grande image, description, trois informations propres au service et un bouton « Réserver sur WhatsApp » avec message prérempli. Fermeture par la croix, Échap ou clic sur le fond ; le focus revient à la carte. Le défilement de la page est bloqué pendant l’ouverture. La réservation est confirmée après échange avec l’équipe. Les dix associations service/photo/message et la restauration du focus ont été vérifiées dans un test JavaScript avec DOM simulé ; cela ne remplace pas une vérification visuelle dans un navigateur.

## Contenu et images

Les 14 photos illustratives ont été générées avec l’outil intégré ImageGen : Hero, dix services, bandeau padel, matériel et paysage final. Les originaux PNG et les WebP optimisés sont dans `assets/images/generated/`. Les prompts exacts sont dans `assets/images/GENERATION-PROMPTS.json` et les sources dans `assets/images/generated-manifest.json`. Le logo a également été régénéré à la demande du client : `assets/images/generated/logo.png` et `logo.webp`, avec transparence. Son prompt est dans `assets/images/generated/LOGO-PROMPT.txt`. L’ancien logo et les extractions du flyer sont conservés pour permettre un retour à la version précédente. Les images générées sont identifiées comme illustrations et ne sont pas présentées comme des interventions réelles du client.

La galerie actuelle est explicitement illustrative ; sa lightbox fonctionne au clic et au clavier (Échap ferme la fenêtre). Aucun avis, prix, certification, lien Facebook ou disponibilité 24h/24 n'a été inventé.

## Personnalisation

- `js/main.js` : descriptions des dix services et messages WhatsApp.
- `css/style.css` : couleurs, mise en page, points de rupture et réduction des animations.
- `index.html` : sections, coordonnées et galerie.
- `assets/images/` : visuels WebP.
- `assets/icons/sprite.svg` : icônes Lucide (licence ISC) et marque WhatsApp issue de Simple Icons (CC0).

Déploiement GitHub Pages ou Vercel : servir ce dossier comme site statique, sans commande de build.

## Vérifications

Syntaxe JavaScript, présence des ressources locales, ancres et réponse HTTP vérifiées. Des règles sont prévues pour 360, 390, 430, 768, 1024, 1440 et 1920 px. Le contrôle visuel interactif n'a pas pu être réalisé : l'hôte d'accès au navigateur était indisponible. Les messages WhatsApp sont encodés ; aucun message n'a été envoyé pendant la création du site.
