# Workflow Git de la squad

Règle d'or : **personne ne commit directement sur `main`**. Une branche par story, une Pull Request relue par un autre membre.

## 1. Mise en place (Scrum Master, 10 min)

1. Créer le dépôt sur GitHub, inviter les membres (*Settings → Collaborators*).
2. Pousser **uniquement le squelette** : `README.md`, `.github/`, `docs/`, et un `index.html` vide.
   ```bash
   git init
   git add README.md .github docs
   git commit -m "chore: initialisation du dépôt"
   git branch -M main
   git remote add origin https://github.com/<equipe>/forum-2026.git
   git push -u origin main
   ```
3. Protéger `main` : *Settings → Branches → Add rule* → cocher **Require a pull request before merging** + **Require approvals (1)**.

## 2. Chaque membre, pour sa story

Chacun configure **son propre nom** (c'est ce qui prouve le travail d'équipe) :
```bash
git config --global user.name "Prénom Nom"
git config --global user.email "adresse@utilisee-sur-github"
```

```bash
git clone https://github.com/<equipe>/forum-2026.git
cd forum-2026
git switch -c feature/US-3-stands        # une branche par story
# ... coder (partir des fichiers du kit), tester ...
git add data/stands.js js/stands.js
git commit -m "feat(stands): affichage des cartes des associations"
git add js/stands.js
git commit -m "feat(stands): recherche insensible aux accents"
git push -u origin feature/US-3-stands
```
Puis sur GitHub : **Compare & pull request**, remplir le modèle, demander une relecture, et **déplacer le ticket Jira en « En revue »**.

> Faites plusieurs petits commits au fil de l'eau plutôt qu'un seul gros : l'historique doit raconter le travail.

## 3. Mettre sa branche à jour (conflits)

`index.html` et `css/style.css` sont partagés : des conflits sont probables, c'est normal.
```bash
git switch main && git pull
git switch feature/US-3-stands
git merge main
# résoudre les conflits dans VS Code (garder les deux blocs si besoin)
git add . && git commit -m "chore: merge main dans US-3"
git push
```

## 4. Conventional Commits

| Préfixe | Usage | Exemple |
|---|---|---|
| `feat` | nouvelle fonctionnalité | `feat(programme): filtre par type` |
| `fix` | correction | `fix(contact): regex e-mail trop stricte` |
| `style` | CSS / mise en forme | `style(hero): contraste du compte à rebours` |
| `docs` | documentation | `docs: ajout URL de prod au README` |
| `refactor` | réorganisation sans changement visible | `refactor(stands): extraire normalize()` |
| `chore` | config, outillage | `chore: template de PR` |

Astuce : mettre le numéro de story dans le message (`feat(stands): ... [US-3]`) pour relier Git et Jira.

## 5. Relire une PR avec Conventional Comments

Format : `label (décoration): sujet`

- `praise: le filtre sans accents est super propre 👏`
- `suggestion: extraire la regex e-mail dans une constante pour la réutiliser ?`
- `issue (blocking): le message de confirmation ne s'affiche pas sur mobile.`
- `question: pourquoi trier les créneaux ici plutôt que dans les données ?`
- `nitpick (non-blocking): indentation à 2 espaces au lieu de 4.`
- `todo: ajouter aria-pressed sur les boutons de filtre.`

Une PR n'est fusionnée que quand **tous les `blocking` sont résolus** et qu'il y a **1 approbation**.

## 6. Déploiement (US-6)

GitHub : *Settings → Pages → Source : Deploy from a branch → `main` / root*. L'URL apparaît après ~1 minute.
