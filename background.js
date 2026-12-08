import { getLinks, STORAGE_KEY } from './storage.js';

// Le service worker MV3 peut être tué et réveillé à tout moment ; le cache est donc
// initialisé paresseusement au premier accès après un réveil, puis tenu à jour par
// storage.onChanged tant que le worker reste actif, pour éviter une lecture
// chrome.storage.local à chaque navigation.
let cache = null;

async function ensureCache() {
  if (cache === null) {
    cache = await getLinks();
  }
  return cache;
}

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === 'local' && changes[STORAGE_KEY]) {
    cache = changes[STORAGE_KEY].newValue ?? [];
  }
});

async function closeIfBlocked(details) {
  // frameId !== 0 = navigation dans une sous-frame (iframe). Fermer tout l'onglet parce
  // qu'une iframe tierce charge par coïncidence une URL bloquée serait disproportionné.
  if (details.frameId !== 0) return;

  const links = await ensureCache();
  const isBlocked = links.some(link => link.enabled && link.url === details.url);
  if (!isBlocked) return;

  try {
    const tab = await chrome.tabs.get(details.tabId);
    const siblingTabs = await chrome.tabs.query({ windowId: tab.windowId });
    // Fermer le dernier onglet d'une fenêtre ferme la fenêtre (et Chrome si c'était la
    // seule) : on ouvre d'abord un onglet vierge pour éviter de tout fermer.
    if (siblingTabs.length <= 1) {
      await chrome.tabs.create({ windowId: tab.windowId });
    }
    await chrome.tabs.remove(details.tabId);
  } catch {
    // L'onglet a pu disparaître entre-temps (fermeture manuelle concurrente) — sans conséquence.
  }
}

// onBeforeNavigate attrape le cas direct (URL tapée/collée) avant même que la page charge.
chrome.webNavigation.onBeforeNavigate.addListener(closeIfBlocked);

// onCommitted expose l'URL après résolution des redirections : nécessaire pour les liens
// ouverts par une appli tierce (ex. IDM) qui passent par une URL de tracking/affilié
// avant d'atteindre la page bloquée — onBeforeNavigate ne voit que l'URL de départ.
chrome.webNavigation.onCommitted.addListener(closeIfBlocked);
