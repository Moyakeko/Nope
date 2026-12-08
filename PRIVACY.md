# Politique de confidentialité — Nope

Nope ferme automatiquement les onglets qui naviguent vers une URL présente dans une
liste que vous constituez et contrôlez entièrement. C'est sa seule fonction.

## Données traitées

- La liste des URL bloquées est stockée uniquement en local (`chrome.storage.local`).
- Aucune donnée n'est envoyée à un serveur, à l'éditeur ou à un tiers.
- L'extension ne lit pas le contenu des pages visitées, seulement les URL de
  destination via `chrome.webNavigation`.

## Permissions

- `storage` : sauvegarder votre liste localement.
- `webNavigation` : détecter une navigation vers une URL bloquée avant affichage.
- `activeTab` : lire l'URL de l'onglet actif uniquement lors d'un clic sur
  "Ajouter cette page" ; fermer l'onglet concerné si une URL bloquée est détectée.

## Suppression

Désinstaller l'extension supprime automatiquement toutes les données stockées.
