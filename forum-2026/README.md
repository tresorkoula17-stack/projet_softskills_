# Forum des associations 2026

Site vitrine du Forum des associations (16 décembre 2026) pour la Fédération des associations : programme, liste des stands et formulaire de contact.

**Site en ligne :** _à compléter après US-6_
**Board Jira :** _lien_ · **Confluence :** _lien_ · **Canal :** _lien_

## Lancer le projet

Aucune installation : ouvrez `index.html` dans un navigateur.
(Ou, dans VS Code, extension *Live Server* → clic droit sur `index.html` → *Open with Live Server*.)

## Structure

```
index.html          Structure de la page (une section par story)
css/style.css       Styles, rangés par story
js/main.js          US-1 Navigation + compte à rebours
js/programme.js     US-2 Affichage / filtre du programme
js/stands.js        US-3 Recherche / filtre des stands
js/contact.js       US-4 Validation du formulaire
data/programme.js   Données du programme (à modifier librement)
data/stands.js      Données des stands (à modifier librement)
docs/               Backlog Jira (CSV), workflow Git, pages Confluence
```

## Équipe

| Membre | Rôle | Stories |
|---|---|---|
| _Prénom A_ | Scrum Master + dev | US-1, US-6, US-7 |
| _Prénom B_ | Product Owner + dev | US-2 |
| _Prénom C_ | Dev | US-3 |
| _Prénom D_ | Dev | US-4, US-5 |

Voir [docs/GIT-WORKFLOW.md](docs/GIT-WORKFLOW.md) pour les règles de collaboration.
