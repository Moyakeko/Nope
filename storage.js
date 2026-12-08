export const STORAGE_KEY = 'blockedLinks';

export async function getLinks() {
  const { [STORAGE_KEY]: links } = await chrome.storage.local.get({ [STORAGE_KEY]: [] });
  return links;
}

async function saveLinks(links) {
  await chrome.storage.local.set({ [STORAGE_KEY]: links });
}

export async function addLink(url) {
  const links = await getLinks();
  const link = { id: crypto.randomUUID(), url, enabled: true, addedAt: Date.now() };
  links.push(link);
  await saveLinks(links);
  return link;
}

export async function updateLink(id, patch) {
  const links = await getLinks();
  const idx = links.findIndex(l => l.id === id);
  if (idx === -1) return;
  links[idx] = { ...links[idx], ...patch };
  await saveLinks(links);
}

export async function removeLink(id) {
  const links = await getLinks();
  await saveLinks(links.filter(l => l.id !== id));
}

// Validation via l'API URL native : pas de dépendance externe nécessaire.
export function isValidHttpsUrl(str) {
  try {
    return new URL(str.trim()).protocol === 'https:';
  } catch {
    return false;
  }
}
