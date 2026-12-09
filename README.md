# Le Forum des associations

Prototype en français pour une démonstration le 16 décembre 2026. Annuaire filtrable, programme et liste personnelle de stands. Les noms, stands et créneaux sont fictifs. L’équipe doit confirmer les informations de l’événement avant un usage réel.

- [Ouvrir l’application](dist/index.html)
- [Consulter le tableau Kanban](KANBAN.md)
- [Ouvrir l’espace documentaire](docs/index.md)

## Démarrage

Ouvrir `dist/index.html` dans un navigateur. Aucun paquet à installer. Les favoris sont propres au navigateur et à l’adresse d’ouverture de l’application. Pour vérifier leur persistance, tester sur l’adresse du site déployé. Les données de l’annuaire sont dans `dist/app.js` et celles du programme dans `dist/index.html`.

## Dépôt et rendu

Partagez un dépôt Git auprès des 3 ou 4 membres. Chaque personne configure son identité Git, crée une branche par ticket et ouvre une demande de fusion reliée au ticket. Un autre membre vérifie la modification avant fusion sur `main`.

Le jour du rendu, transmettez les liens de l’application, du Kanban, du wiki et du dépôt partagé. Marquez la version présentée avec `git tag rendu-v1` puis poussez ce tag. Pour exporter les traces :

```sh
git log --graph --all --decorate --oneline
git shortlog -sn HEAD
git bundle create forum.bundle --all
```

Le commit de démarrage correspond au prototype préparé avec l’IA. Les contributions et revues effectuées par les membres constitueront l’historique collaboratif.
