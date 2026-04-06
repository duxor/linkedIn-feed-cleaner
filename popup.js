const DEFAULTS = {
  filterAds: true,
  filterBudgetPromo: true,
  filterJobSuggestions: true,
};

const ids = Object.keys(DEFAULTS);

chrome.storage.sync.get(DEFAULTS, (settings) => {
  ids.forEach(id => {
    document.getElementById(id).checked = settings[id];
  });
});

let saveTimeout;

function saveSettings() {
  const settings = {};
  ids.forEach(id => {
    settings[id] = document.getElementById(id).checked;
  });

  chrome.storage.sync.set(settings, () => {
    const status = document.getElementById('status');
    status.classList.add('visible');
    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(() => status.classList.remove('visible'), 1500);
  });
}

ids.forEach(id => {
  document.getElementById(id).addEventListener('change', saveSettings);
});
