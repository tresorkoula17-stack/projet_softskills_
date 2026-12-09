# Décision – [titre court de l'arbitrage]

| | |
|---|---|
| **Statut** | Proposée / **Validée** / Rejetée |
| **Date et heure** | |
| **Décideur** | Product Owner (_nom_) |
| **Consultés** | _équipe, client_ |
| **Ticket Jira** | |

## Contexte
_Que s'est-il passé ? (ex. : « À T+40, le client demande d'ajouter un plan d'accès au forum, urgent ». Ou : « Membre C absent pour le reste du sprint ».)_

## Options envisagées
| Option | Avantages | Inconvénients |
|---|---|---|
| A. Intégrer dans le sprint en retirant une story | | |
| B. Intégrer en réduisant le périmètre d'une story | | |
| C. Reporter au sprint suivant | | |

## Décision
_Option retenue et justification (valeur pour le client vs. capacité restante)._

## Conséquences
- Stories modifiées / retirées du sprint :
- Nouvelle répartition :
- Message envoyé au client (copie) :

---

### Exemple rempli (à supprimer)
**Contexte :** à T+45, Membre C « tombe malade ». US-3 Stands (5 pts) est à moitié faite, branche poussée.
**Options :** A) D reprend US-3 et abandonne US-5 ; B) A reprend US-3 après US-1, US-6 réduite au strict minimum ; C) livrer les stands sans recherche.
**Décision :** B + C partiel — A reprend la branche `feature/US-3-stands` et livre l'affichage + filtre catégorie ; la recherche texte est reportée (nouveau ticket au backlog). US-5 conservée car exigée pour un usage mobile le jour J.
**Conséquences :** vélocité prévue 24 → 21 points ; ticket « US-3b Recherche texte » créé au backlog ; client informé sur le canal.
