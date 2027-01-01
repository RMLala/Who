# WorshipFlow 5.9.1 — compilation Android

Variante principale : API 29 (Android 10+). La version est 5.9.1 (versionCode par défaut 36).

1. Configurer les secrets GitHub `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS` et `KEY_PASSWORD`. Ne jamais committer le keystore ou les mots de passe.
2. GitHub Actions → WorshipFlow Android 5.9.1 → Run workflow (ou push sur `main`).
3. Le workflow calcule `RELEASE_CODE = 1000 + GITHUB_RUN_NUMBER` pour la Release signée et vérifie l’empreinte SHA-256 du certificat.
4. Télécharger l’artefact `WorshipFlow-5.9.1-delivery-api29` (APK API 29 signé, HTML standalone et archive source ZIP).

Compilation Debug locale : `npm ci`, `npm run build:standalone`, `npm test`, `npx cap sync android`, puis dans `android/` : `./gradlew assembleApi29Debug`.

Release locale : définir `ANDROID_KEYSTORE_PATH`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` et `ANDROID_KEY_PASSWORD`, puis lancer `./gradlew assembleApi29Release -PreleaseCode=N`.
