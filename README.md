# CV — Lab ICT-324

Application monopage (Vue 3 + Vite + Tailwind CSS v4) conçue en approche *mobile-first*, sans CDN externe, prête pour Azure DevOps Server, SonarCloud et Azure Static Web Apps.

## Commandes

- `npm ci` : installer les dépendances
- `npm run dev` : lancer le serveur de développement
- `npm run test` : lancer les tests unitaires en mode watch
- `npm run test:ci` : lancer les tests avec rapport JUnit (`reports/junit.xml`) et couverture (`coverage/lcov.info` et `coverage/cobertura-coverage.xml`)
- `npm run build` : construire le bundle de production dans `dist/`
- `npm run deploy:local` : déployer localement sur Azure Static Web Apps (demande le jeton de manière interactive)

## Éléments à personnaliser par les étudiants

1. **Données et template du CV** : modifier `src/data/defaultCv.js` (`template` : `classic`, `sidebar`, `minimal`, `modern`, `compact` ou `timeline`, également surchargeable au build via `VITE_CV_TEMPLATE`).
2. **Thème Tailwind CSS** : modifier les variables `@theme` dans `src/style.css`.
3. **Photo de profil** : remplacer `src/assets/profile.png`.
4. **Tests unitaires** : adapter et enrichir les tests dans `tests/`.
5. **SonarCloud** : configurer `sonar-project.properties` et ajouter la variable secrète `SONAR_TOKEN` dans le pipeline de build Azure DevOps Server.
6. **Pipelines Azure DevOps Server** : créer les pipelines à partir de `.azure-pipelines/build.yml`, `.azure-pipelines/release.yml` et `.azure-pipelines/deploy.yml` (pool d'agents Windows `MonPool`), configurer la variable secrète `SWA_DEPLOYMENT_TOKEN` pour les déploiements `staging` et `production`, et activer la *Build Validation* dans les politiques de branche pour la validation sur Pull Request.
