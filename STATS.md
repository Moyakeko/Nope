# STATS.md — usage du socle Harnais sur ce projet

> Squelette créé automatiquement à l'installation (aucune confirmation nécessaire —
> comme `SESSION.md`), puis rempli exclusivement par la skill `harnais-stats` — jamais
> sans accord explicite de l'utilisateur avant chaque mise à jour de contenu. Pensé pour
> être collecté et comparé entre plusieurs projets : ne pas changer la structure des
> sections/colonnes ci-dessous sans une bonne raison de casser cette comparabilité.

## Projet

- Nom : <à renseigner — projet non encore onboardé, voir `onboard-project`>
- Version du socle au dernier relevé : 1.12
- Dernier relevé : 2026-08-26

## Usage par skill

| Skill | Utilisée | Pertinence (1-5 ou « pas d'avis ») | Problèmes rencontrés |
|---|---|---|---|
| onboard-project | Non | pas d'avis | - |
| dev-cycle | Non | pas d'avis | - |
| security-audit | Non | pas d'avis | - |
| sandbox-pretest | Non | pas d'avis | - |
| deploy-checklist | Non | pas d'avis | - |
| skill-builder | Non | pas d'avis | - |
| session-checkpoint | Non | pas d'avis | - |
| checkpoint-pause | Non | pas d'avis | - |
| checkpoint-resume | Non | pas d'avis | - |
| update-harnais | Oui (1×) | 2 — à revoir | Bootstrap `install.ps1` bloqué deux fois de suite (process `node.exe` idle, CPU/mémoire figés, aucune sortie ni écriture, ~15 min cumulées) avant qu'un contournement (appel direct de `node apply.js` en court-circuitant `install.ps1`) ne fonctionne en <1s. Cause racine non confirmée (le script s'autodétruit après lancement, empêchant l'inspection). Incident détaillé transmis séparément pour correction du socle. |
| find-skills | Non | pas d'avis | - |
| harnais-report | Non | pas d'avis | - |
| harnais-stats | Oui (1×, ce relevé) | pas d'avis | - |
| perplexity-research | Non | pas d'avis | - |
| graphify | Non | pas d'avis | - |

## Retours libres

Premier relevé juste après une mise à jour v1.8→v1.12 mouvementée côté bootstrap
Windows. Le mécanisme de fusion (`apply.js`) lui-même s'est comporté correctement une
fois isolé du problème — le souci est localisé à `install.ps1`.

## Historique des relevés

- 2026-08-26 : premier relevé — socle v1.12 fraîchement installé (mise à jour depuis
  v1.8 le même jour). `update-harnais` notée 2/5 suite à l'incident `install.ps1`
  (bootstrap bloqué deux fois, contourné par appel direct de `apply.js`). Aucune autre
  skill utilisée sur ce projet à ce stade (projet pas encore onboardé).
