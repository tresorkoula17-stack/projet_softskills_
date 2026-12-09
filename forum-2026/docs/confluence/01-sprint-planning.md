# Compte-rendu – Sprint Planning « Forum »

**Date :** 09/12/2026 · **Durée :** 15 min · **Présents :** _…_ · **Rédacteur :** _…_

## Objectif du sprint
> Livrer une page web en ligne présentant le programme du Forum 2026, la liste des stands et un formulaire de contact fonctionnel.

## Durée et rituels (sprint compressé de 2 h)
| Heure | Rituel | Durée |
|---|---|---|
| T+0 | Sprint Planning | 15 min |
| T+15 | Dev – bloc 1 | 35 min |
| T+50 | Daily | 5 min |
| T+55 | Dev – bloc 2 | 35 min |
| T+90 | Daily + intégration / déploiement | 10 min |
| T+100 | Sprint Review (démo) | 10 min |
| T+110 | Rétrospective | 10 min |

## Stories retenues
| Story | Points | Responsable | Relecteur |
|---|---|---|---|
| US-7 Mise en place dépôt/board | 1 | | |
| US-1 Accueil et navigation | 3 | | |
| US-2 Programme | 5 | | |
| US-3 Stands | 5 | | |
| US-4 Contact | 5 | | |
| US-5 Responsive & accessibilité | 3 | | |
| US-6 Mise en ligne | 2 | | |
| **Total** | **24** | | |

Méthode d'estimation : Planning Poker (suite de Fibonacci), référence US-1 = 3 points.

## Risques identifiés
- Conflits Git sur `index.html` et `style.css` → chacun ne modifie que la section de sa story ; merges fréquents de `main`.
- Absence d'un membre → les stories sont indépendantes ; le Scrum Master réattribue (voir page Décisions).
- Ajout d'exigence par le client → le PO arbitre, décision tracée sur une page Décision.

## Décisions prises
- Site statique HTML/CSS/JS (pas de framework) pour aller vite et déployer sur GitHub Pages.
- Formulaire : validation côté client, envoi simulé (Formspree en option).
