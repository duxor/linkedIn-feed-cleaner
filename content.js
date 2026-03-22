const AD_LABELS = [
  'promoted',
  'gesponsert',
  'sponsorisé',
  'promocionado',
  'sponsorizzato',
  'promovirano',
  'sponzorirano',
  'promovido',
  'dipromosikan',
  'sponsorlu',
  'プロモーション',
  '홍보',
  '推广',
];

function shrinkAds() {
  try {
    document.querySelectorAll('div.feed-shared-update-v2 span, div.feed-shared-update span').forEach(span => {
      const text = span.innerText.trim().toLowerCase();

      if (!AD_LABELS.includes(text)) {
        return;
      }

      const post = span.closest('div.feed-shared-update-v2, div.feed-shared-update');
      if (!post || post.classList.contains('ad-shrunk')) {
        return;
      }

      post.classList.add('ad-shrunk');

      // Clear inner content
      post.replaceChildren();

      // Style the placeholder to minimize space
      post.style.height = 'auto';
      post.style.padding = '0 8px';
      post.style.backgroundColor = '#ffe5e5';
      post.style.border = '1px solid var(--color-text-low-emphasis, red)';
      post.style.overflow = 'hidden';

      // Add a message to indicate the ad has been removed
      const msg = document.createElement('div');
      msg.style.fontSize = '12px';
      msg.style.color = 'var(--color-text-low-emphasis)';
      msg.style.textAlign = 'right';
      msg.style.fontWeight = 'normal';

      const textNode = document.createTextNode('ad removed - ');
      const link = document.createElement('a');
      link.href = 'https://github.com/duxor/linkedIn-feed-cleaner';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'learn more';
      link.style.textDecoration = 'underline';
      link.style.color = 'var(--color-text-low-emphasis, red)';

      msg.appendChild(textNode);
      msg.appendChild(link);
      post.appendChild(msg);
    });
  } catch (err) {
    console.error('LinkedIn Feed Cleaner error:', err);
  }
}

// Run once on page load
shrinkAds();

// Observe for changes in the DOM and run shrinkAds when changes occur
let debounceTimer;
const observer = new MutationObserver(() => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(shrinkAds, 150);
});

observer.observe(document.body, { childList: true, subtree: true });
