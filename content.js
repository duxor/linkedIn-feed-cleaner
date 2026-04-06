(function () {
  // Exact-match labels: element's full text must be exactly one of these
  const AD_LABELS = [
    'promoted',
    'promoted by linkedin',
  ];

  // Section labels: used by LinkedIn for non-organic feed modules
  const SECTION_LABELS = [
    'get more out of your budget',
    'jobs recommended for you',
    'ready for your new gig?',
    'starting a new position',
  ];

  function isAdLabel(text) {
    const normalized = text.toLowerCase();
    return AD_LABELS.includes(normalized);
  }

  function isSectionLabel(text) {
    const normalized = text.toLowerCase();
    return SECTION_LABELS.includes(normalized);
  }

  function removePost(post) {
    post.classList.add('ad-shrunk');
    post.innerHTML = '';
    post.style.height = 'auto';
    post.style.padding = '0 8px';
    post.style.backgroundColor = '#ffe5e5';
    post.style.border = '1px solid var(--color-text-low-emphasis, red)';
    post.style.overflow = 'hidden';

    const msg = document.createElement('div');
    const label = document.createTextNode('ad removed - ');
    const link = document.createElement('a');
    link.href = 'https://github.com/duxor/linkedIn-feed-cleaner';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'learn more';
    link.style.textDecoration = 'underline';
    link.style.color = 'var(--color-text-low-emphasis, red)';
    msg.appendChild(label);
    msg.appendChild(link);
    msg.style.fontSize = '12px';
    msg.style.color = 'var(--color-text-low-emphasis)';
    msg.style.textAlign = 'right';
    msg.style.fontWeight = 'normal';

    post.appendChild(msg);
  }

  function shrinkAds() {
    document.querySelectorAll('span, p').forEach(el => {
      const text = (el.textContent || '').trim();

      // For ad labels ("Promoted"), require exact match to avoid false positives
      // on posts that merely mention the word in their body text
      const isAd = isAdLabel(text);
      const isSection = isSectionLabel(text);
      if (!isAd && !isSection) return;

      const post = el.closest('div[role="listitem"], div.feed-shared-update-v2, div.feed-shared-update');
      if (!post || post.classList.contains('ad-shrunk')) return;

      removePost(post);
    });
  }

  shrinkAds();

  let debounceTimer;
  function debouncedShrinkAds() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(shrinkAds, 100);
  }

  const observer = new MutationObserver(debouncedShrinkAds);
  observer.observe(document.body, { childList: true, subtree: true });

  setInterval(debouncedShrinkAds, 2000);
})();
