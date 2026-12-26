# Rapport WorshipFlow 5.9.0 — vidéo locale et sections répétables

Date : 26 décembre 2026  
Dépôt : `RMLala/Who`  
Base : `main` — `dc6ae8e` (5.8.8)  
Branche : `feat/worshipflow-video-rehearsal-sync-20261226`  
PR : [#14 — WorshipFlow 5.9.0](https://github.com/RMLala/Who/pull/14) — brouillon, non fusionnée.

## Fonctionnalités intégrées

- Sélecteur Android `ACTION_OPEN_DOCUMENT` pour les vidéos, avec permission de lecture persistante.
- Sélection vidéo par fichier dans le navigateur; stockage IndexedDB dans le store `media`.
- Lecteur HTML `video` pour les vidéos; commandes de lecture, recherche, A/B et synchronisation partagées. Le lecteur audio existant reste distinct. L'écran Android reste allumé pendant la lecture vidéo; les contrôles EQ audio sont masqués pour la vidéo.
- Structuration des paroles en sections. Les blocs identiques sont normalisés et regroupés automatiquement, tout en conservant chaque occurrence dans l'ordre du programme.
- Ajout, suppression et réordonnancement des occurrences. Chaque occurrence est développée en lignes propres et possède ses propres repères temporels.
- Renommer une section ne supprime plus ses timings; modifier les paroles ou l'ordre invalide les timings concernés.
- Sauvegarde/restauration : blobs vidéo navigateur inclus lorsque l'option médias est cochée; validation des données vidéo importées; gestion d'erreur en cas de quota IndexedDB.
- Les URI vidéo natives Android restent locales et ne sont pas intégrées au fichier de sauvegarde. Cette limite est indiquée dans l'interface.
- Essai AppForge : libellés et fixture de test alignés sur 168 h / 7 jours. Le Worker central n'a pas été modifié dans cette PR.

## Livrable HTML

Fichier auto-contenu : `dist/WorshipFlow-5.9.0-standalone.html`

- SDK AppForge intégré dans le fichier.
- Aucun fichier JavaScript local séparé requis.
- Manifest PWA retiré pour le mode fichier standalone.
- Test direct `file://` effectué dans Chromium.

## Contrôles exécutés

Run Android/CI : [51913118281](https://github.com/RMLala/Who/actions/runs/51913118281)

- `npm test` : réussi.
- Playwright : réussi aux largeurs 390 px et 1280 px.
- Test de cinq occurrences du refrain : réussi; cinq repères indépendants conservés.
- Test du rendu lecteur : les cinq occurrences sont effectivement affichées.
- Test standalone `file://` : ouverture directe, stockage local d'une vidéo dans IndexedDB et création du lecteur vidéo réussis.
- Compilation Android Debug API 29 : réussie. Aucun artefact Debug n'est publié.
- Scan AppForge V3 séparé : réussi ([run 51913164860](https://github.com/RMLala/Who/actions/runs/51913164860)).
- Audit central AppForge : résultat d'audit `passed=true`, zéro finding bloquant. L'étape d'upload du rapport échoue car le quota global de stockage GitHub Actions est atteint ([run 51913164917](https://github.com/RMLala/Who/actions/runs/51913164917)).
- Le build Release signé API 29 n'a pas été lancé sur l'événement PR, car les secrets de signature ne sont pas exposés à cet événement. Le workflow permet maintenant un lancement manuel `workflow_dispatch` sur cette branche; il vérifie l'empreinte SHA-256 attendue et prépare un ZIP contenant l'APK API 29 signé et le HTML standalone.

## Sécurité et limites restantes

- `npm audit` signale 7 avis dans l'arbre de dépendances de développement : 2 critiques, 1 élevé, 4 modérés. Le correctif complet de `@capacitor/cli` demande la migration majeure vers 7.6.11. Aucun `npm audit fix --force` n'a été appliqué, afin de ne pas casser la pile Capacitor 6. À traiter dans une migration sécurité séparée.
- La lecture Android réelle d'un URI `content://` doit encore être validée sur un téléphone physique. Le test automatisé utilise un plugin Android simulé.
- L'upload d'artefacts GitHub reste bloqué par le quota de stockage. Aucun ancien artefact n'a été supprimé.
- Aucun APK Release signé ni dépôt Dropbox n'est déclaré livré à ce stade.

## Étape de génération Release

Dans GitHub : **Actions** → **WorshipFlow Android 5.9.0** → **Run workflow** → sélectionner la branche `feat/worshipflow-video-rehearsal-sync-20261226` → **Run workflow**.

Le workflow doit produire `WorshipFlow-5.9.0-delivery-api29` (ZIP contenant APK Release API 29 signé + HTML standalone). L'upload peut rester bloqué tant que le quota GitHub Actions n'est pas libéré.

## État de livraison

- `main` inchangée.
- PR #14 ouverte en brouillon.
- HTML standalone commité sur la branche.
- APK Release API 29 : en attente de lancement manuel et de vérification de signature.
- Dropbox : en attente de l'artefact final et de la confirmation du dossier cible.
- Test physique Android : en attente.
