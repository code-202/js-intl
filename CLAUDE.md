# CLAUDE.md

## Exécution des commandes du projet

- Les scripts yarn, node, webpack et eslint doivent être lancés **dans le conteneur Docker console**, jamais sur l'hôte.
- Commande à utiliser, depuis la racine du projet :

  ```bash
  make run CMD="yarn <script>"
  ```

  Exemples : `make run CMD="yarn eslint"`, `make run CMD="yarn build"`.
- Ne pas appeler `docker exec` ou `docker run` directement, et ne pas lire `docker/.env` pour trouver des noms de conteneur.
- Ne pas démarrer le conteneur soi-même. Si `make run CMD="true"` échoue (`No such container`, `is not running`), demander à l'utilisateur de lancer `make console` dans son terminal, puis relancer la vérification.
- Les scripts longs (`yarn dev`, `yarn start`) ne doivent pas bloquer la session : les lancer en arrière-plan et le signaler.
- Rapporter fidèlement la sortie des scripts qui échouent.

Scripts disponibles : voir `package.json`. Il n'existe pas de script `test` pour l'instant ; `make test` échouera tant qu'il n'y en a pas.
