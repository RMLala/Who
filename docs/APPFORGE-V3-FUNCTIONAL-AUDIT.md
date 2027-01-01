# WorshipFlow — audit fonctionnel AppForge V3

## Portée et état

Cet audit remplace le plan initial de vérification. Il distingue les éléments visibles dans le code des fonctions réellement prouvées par des tests.

### Éléments présents dans le dépôt
- Client AppForge V3 intégré à l'application et configuration du produit `WORSHIPFLOW`.
- Synchronisation cloud via le Worker central, sans compte, email, mot de passe ni organisation propres à l'utilisateur final.
- Données métier locales dans IndexedDB; médias Android natifs référencés par URI persistante.
- Verrouillage PIN et biométrie via plugin Android natif.
- Sauvegarde/restauration locale et partage de fichiers.
- Historique des cultes conservé comme donnée métier; ne pas le confondre avec l'historique des versions de l'application.

### Contrôles automatisés déjà présents
- Tests AppForge et données/synchronisation.
- Tests navigateur mobile et desktop.
- Tests de répétition de sections et de repères indépendants.
- Tests de persistance d'une URI vidéo locale et de lecture vidéo HTML.
- Contrôle de signature APK dans le workflow Release API 29.

### Correctifs de l'audit 5.9.1
- Le lecteur vidéo Android ne doit plus recouvrir l'écran des paroles : surface vidéo en haut, sans assombrir ni bloquer la page située derrière.
- La pose d'un repère vidéo natif interroge maintenant la position exacte du lecteur au lieu de se fier uniquement au dernier événement de progression.
- Le HTML standalone est régénéré depuis les sources courantes pour empêcher les écarts entre `www/index.html` et le fichier autonome.
- Le workflow prépare aussi un ZIP du projet source suivi par Git.

## Limites / contrôles manuels restant nécessaires
- Les fonctions PIN/biométrie doivent être vérifiées sur un appareil Android réel, avec l'écran verrouillé et les cas d'annulation/refus.
- Le partage/restauration Drive doit être vérifié avec des fichiers réels et les versions de sauvegarde antérieures.
- La lecture vidéo native, les gestes tactiles hors de la surface vidéo, la rotation et les repères doivent être vérifiés sur téléphone.
- Les avis de sécurité des dépendances npm doivent être réévalués avant une migration majeure de Capacitor. Ne pas appliquer de mise à niveau majeure automatique sans tests de compatibilité.

## Règle de validation
Une fonction présente dans le code n'est pas considérée comme validée tant que le test correspondant ne passe pas. Une réussite CI ne prouve pas la compatibilité sur tous les téléphones Android. Toute livraison doit inclure le HTML standalone, l'APK Release signé API 29 et le projet source complet; aucun APK Debug ne doit être livré.

### Résultat du contrôle npm audit
Le contrôle CI du 1er janvier 2027 relève 7 avis : 2 critiques (`cross-spawn`, `tar`), 1 élevé (`@capacitor/cli`) et 4 modérés (`glob`, `minimatch`, `rimraf`, `semver`). La correction de `@capacitor/cli` demande Capacitor 7.6.11 (migration majeure). Les dépendances ne sont donc pas déclarées propres; prévoir une migration distincte avec tests de compatibilité Android et sauvegarde/restauration. Aucun `npm audit fix --force` n'est appliqué dans cette correction vidéo.
