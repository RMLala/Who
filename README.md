# WorshipFlow 5.9.1

Version 5.9.1 : correction de l’affichage des paroles avec vidéo, synchronisation plus précise des repères, génération reproductible du HTML standalone et livraison du projet source complet.

- Application Web/PWA et Android Capacitor 6.
- Point d’entrée Web : `www/index.html`.
- Pont natif Android : `android/app/src/main/java/com/worshipflow/app/NativeAudioPlugin.java`.
- HTML standalone généré : `dist/WorshipFlow-5.9.1-standalone.html`.

## Développement et contrôles

```bash
npm ci
npm run build:standalone
npm test
npx playwright install chromium
node tests/browser.cjs
npx cap sync android
```

Le workflow GitHub Actions contrôle les tests, l’interface mobile/desktop, compile l’APK API 29, vérifie la signature Release et archive le projet source suivi par Git (sans `.git`, secrets locaux ni `node_modules`). Les APK Debug peuvent être utilisés par la CI pour les contrôles, mais ne font jamais partie de la livraison utilisateur.
