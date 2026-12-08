import { getLinks, addLink, updateLink, removeLink, isValidHttpsUrl } from '../storage.js';

const listEl = document.getElementById('link-list');
const addCurrentBtn = document.getElementById('add-current-page');
const form = document.getElementById('add-manual-form');
const input = document.getElementById('manual-url-input');
const errorEl = document.getElementById('form-error');

async function render() {
  const links = await getLinks();
  listEl.innerHTML = '';
  for (const link of links) {
    const li = document.createElement('li');

    const toggle = document.createElement('input');
    toggle.type = 'checkbox';
    toggle.checked = link.enabled;
    toggle.addEventListener('change', () => updateLink(link.id, { enabled: toggle.checked }));

    const urlSpan = document.createElement('span');
    urlSpan.textContent = link.url;
    urlSpan.title = link.url;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Supprimer';
    deleteBtn.addEventListener('click', async () => {
      await removeLink(link.id);
      render();
    });

    li.append(toggle, urlSpan, deleteBtn);
    listEl.append(li);
  }
}

addCurrentBtn.addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.url || !isValidHttpsUrl(tab.url)) {
    showError('Cette page ne peut pas être ajoutée (seules les URL https:// sont acceptées).');
    return;
  }
  hideError();
  await addLink(tab.url);
  render();
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const value = input.value.trim();
  if (!isValidHttpsUrl(value)) {
    showError('URL invalide : doit commencer par https:// et être bien formée.');
    return;
  }
  hideError();
  await addLink(value);
  input.value = '';
  render();
});

function showError(msg) { errorEl.textContent = msg; errorEl.hidden = false; }
function hideError() { errorEl.hidden = true; }

render();
