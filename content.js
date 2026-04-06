(function () {
  const DEFAULTS = {
    filterAds: true,
    filterBudgetPromo: true,
    filterJobSuggestions: true,
  };

  // Exact-match labels: element's full trimmed text must equal one of these
  const AD_LABELS = [
    'promoted',
    'promoted by linkedin',
  ];

  const BUDGET_LABELS = [
    'get more out of your budget',
  ];

  const JOB_LABELS = [
    'jobs recommended for you',
    'ready for your new gig?',
    'starting a new position',
  ];

  let settings = { ...DEFAULTS };

  function removePost(post) {
    post.classList.add('ad-shrunk');
    post.innerHTML = '';
    post.style.height = 'auto';
    post.style.padding = '0 8px';
    post.style.overflow = 'hidden';

    const msg = document.createElement('div');
    const label = document.createTextNode('ad removed \u2013 ');
    const link = document.createElement('a');
    link.href = 'https://github.com/duxor/linkedIn-feed-cleaner';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'learn more';
    link.style.textDecoration = 'underline';
    link.style.color = 'var(--color-text-low-emphasis)';
    msg.appendChild(label);
    msg.appendChild(link);
    msg.style.fontSize = '12px';
    msg.style.color = 'var(--color-text-low-emphasis)';
    msg.style.textAlign = 'right';
    msg.style.fontWeight = 'normal';

    post.appendChild(msg);
  }

  function shouldRemove(normalizedText) {
    if (settings.filterAds && AD_LABELS.includes(normalizedText)) return true;
    if (settings.filterBudgetPromo && BUDGET_LABELS.includes(normalizedText)) return true;
    if (settings.filterJobSuggestions && JOB_LABELS.includes(normalizedText)) return true;
    return false;
  }

  function shrinkAds() {
    document.querySelectorAll('span, p').forEach(el => {
      const text = (el.textContent || '').trim().toLowerCase();
      if (!shouldRemove(text)) return;

      const post = el.closest('div[role="listitem"], div.feed-shared-update-v2, div.feed-shared-update');
      if (!post || post.classList.contains('ad-shrunk')) return;

      removePost(post);
    });
  }

  function init(newSettings) {
    settings = { ...DEFAULTS, ...newSettings };
    shrinkAds();
  }

  // Load settings then start
  chrome.storage.sync.get(DEFAULTS, (stored) => {
    init(stored);

    let debounceTimer;
    function debouncedShrinkAds() {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(shrinkAds, 100);
    }

    const observer = new MutationObserver(debouncedShrinkAds);
    observer.observe(document.body, { childList: true, subtree: true });

    setInterval(debouncedShrinkAds, 2000);
  });

  // React to settings changes without reloading the page
  chrome.storage.onChanged.addListener((changes) => {
    Object.keys(changes).forEach(key => {
      settings[key] = changes[key].newValue;
    });
    shrinkAds();
  });
})();
