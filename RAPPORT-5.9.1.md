# WorshipFlow 5.9.1 — audit technique et correctifs

Date : 1er janvier 2027  
Dépôt : `RMLala/Who`  
Base : `main` — `ef68e127d16ded8c274a43ab77cc60f477020b75` (5.9.0)  
Branche de correction : `fix/worshipflow-video-lyrics-visible-20270101`

## Constat prioritaire confirmé

La lecture Android des vidéos locales passait par un `Dialog` natif centré, opaque et assombrissant l'activité. Ce dialogue recouvrait l'écran WebView entier : les paroles et la barre de pose des repères restaient dans le DOM, mais étaient visuellement masquées pendant la vidéo. Le problème n'était donc pas une suppression des paroles, mais une mauvaise composition des couches natives Android.

Autre point de précision : les repères natifs étaient alimentés par un événement de progression toutes les 500 ms. Un appui sur « Marquer » pouvait donc enregistrer le dernier temps reçu plutôt que la position exacte du lecteur.

## Corrections implémentées dans cette branche

- Lecteur vidéo Android repositionné en haut, limité à une surface 16:9 de taille contrôlée.
- Fenêtre vidéo non assombrissante et non modale : les paroles restent visibles sous la vidéo et les commandes de repères restent accessibles.
- Conservation de la lecture directe de l'URI `content://` : aucune copie de la vidéo dans le stockage privé de l'application.
- Ajout d'une lecture de l'état exact de `VideoView` au moment où l'utilisateur pose un repère.
- Interface du lecteur HTML conservée : vidéo, paroles, commandes et repères restent dans le même écran.
- Test de non-régression navigateur : paroles visibles pendant la lecture vidéo et pendant la synchronisation.
- Génération reproductible du HTML standalone à partir de `www/index.html` et `www/appforge-cloud-sync.js`, pour éviter de livrer un standalone obsolète.
- Workflow de livraison étendu au ZIP du projet source suivi par Git, en plus du HTML standalone et de l'APK Release API 29.
- Version applicative portée à 5.9.1 / versionCode 36. Les anciennes versions et leurs fichiers restent conservés.

## Vérifications prévues par CI

- Tests Node et AppForge.
- Tests Playwright mobile (390 px) et desktop (1280 px).
- Test standalone lancé en `file://`.
- Compilation Android API 29.
- Vérification cryptographique de la signature Release avec l'empreinte enregistrée.
- Génération des trois livrables : HTML standalone, APK Release API 29 signé et ZIP source.

## Points qui nécessitent encore une preuve physique

- Vérifier sur téléphone Android que le dialogue vidéo non modal laisse effectivement les paroles et les interactions tactiles accessibles sur la version du système utilisée.
- Vérifier la lecture réelle de plusieurs URI `content://` et les transitions pause/reprise/fin.
- Vérifier le comportement en mode paysage, petit écran et avec les commandes de synchronisation ouvertes.

Aucun test automatisé ne remplace ces vérifications sur appareil réel. Ne pas déclarer la version finale prête à livrer avant les contrôles CI et le test Android physique.

## Audit sécurité des dépendances npm

Le contrôle `npm audit` exécuté par la CI a relevé 7 avis dans l'arbre de dépendances de développement : 2 critiques (`cross-spawn`, `tar`), 1 élevé (`@capacitor/cli`) et 4 modérés (`glob`, `minimatch`, `rimraf`, `semver`). Le correctif proposé par npm pour `@capacitor/cli` passe à Capacitor 7.6.11, donc implique une migration majeure de la pile Capacitor et Android. Cette migration n'est pas mélangée au correctif vidéo pour éviter de casser l'application sans validation de compatibilité. Ces avis restent ouverts et doivent être traités dans une branche de migration dédiée; la version 5.9.1 ne doit pas être présentée comme exempte de vulnérabilités npm.
