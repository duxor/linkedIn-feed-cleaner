// Get more out of your budget
// Jobs recommended for you
// job update

const PROMOTED_TEXTS = ['promoted', 'promoted by linkedin', 'get more out of your budget', 'starting a new position', 'jobs recommended for you', 'ready for your new gig?'];

function isPromoted(text) {
  return PROMOTED_TEXTS.some(t => text.toLowerCase().includes(t));
}

function shrinkAds() {
  // Use more specific selectors to find promoted posts
  // 1. Look for spans with the specific class used for "Promoted" label
  const promotedSpans = document.querySelectorAll('span.update-components-actor__sub-description');
  
  promotedSpans.forEach(span => {
    // Use textContent instead of innerText for better reliability with hidden elements
    const text = (span.textContent || span.innerText || '').trim().toLowerCase();
    
    if (!isPromoted(text)) {
      return;
    }

    const post = span.closest('div.feed-shared-update-v2, div.feed-shared-update');
    if (!post || post.classList.contains('ad-shrunk')) {
      return;
    }

    console.log('------------------------------------');
    console.log('------------------------------------');
    console.log('Ad removed.');
    console.log('------------------------------------');
    console.log('------------------------------------');

    post.classList.add('ad-shrunk');

    // Clear inner content
    post.innerHTML = '';

    // Set height to 1px to prevent the ad from taking up space
    post.style.height = 'auto';
    post.style.padding = '0 8px';
    post.style.backgroundColor = '#ffe5e5';
    post.style.border = '1px solid var(--color-text-low-emphasis, red)';
    post.style.overflow = 'hidden';

    // Add a message to indicate the ad has been removed
    const msg = document.createElement('div');
    msg.innerHTML = 'ad removed - <a href="https://github.com/duxor/linkedIn-feed-cleaner" target="_blank" style="text-decoration:underline; color: var(--color-text-low-emphasis, red)">learn more</a>';
    msg.style.fontSize = '12px';
    msg.style.color = 'var(--color-text-low-emphasis)';
    msg.style.textAlign = 'right';
    msg.style.fontWeight = 'normal';

    post.appendChild(msg);
  });
  
  // 2. Also check all spans as fallback for other promotion types
  document.querySelectorAll('span').forEach(span => {
    const text = (span.textContent || span.innerText || '').trim().toLowerCase();

    if (!isPromoted(text)) {
      return;
    }

    const post = span.closest('div.feed-shared-update-v2, div.feed-shared-update');
    if (!post || post.classList.contains('ad-shrunk')) {
      return;
    }

    console.log('------------------------------------');
    console.log('------------------------------------');
    console.log('Ad removed (fallback detection).');
    console.log('------------------------------------');
    console.log('------------------------------------');

    post.classList.add('ad-shrunk');

    // Clear inner content
    post.innerHTML = '';

    // Set height to 1px to prevent the ad from taking up space
    post.style.height = 'auto';
    post.style.padding = '0 8px';
    post.style.backgroundColor = '#ffe5e5';
    post.style.border = '1px solid var(--color-text-low-emphasis, red)';
    post.style.overflow = 'hidden';

    // Add a message to indicate the ad has been removed
    const msg = document.createElement('div');
    msg.innerHTML = 'ad removed - <a href="https://github.com/duxor/linkedIn-feed-cleaner" target="_blank" style="text-decoration:underline; color: var(--color-text-low-emphasis, red)">learn more</a>';
    msg.style.fontSize = '12px';
    msg.style.color = 'var(--color-text-low-emphasis)';
    msg.style.textAlign = 'right';
    msg.style.fontWeight = 'normal';

    post.appendChild(msg);
  });
}

// Run once on page load
shrinkAds();

// Debounce function to prevent too frequent execution
let debounceTimer;
function debouncedShrinkAds() {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(shrinkAds, 100);
}

// Observe for changes in the DOM and run shrinkAds when changes occur
const observer = new MutationObserver(() => debouncedShrinkAds());

observer.observe(document.body, { childList: true, subtree: true });

// Also run periodically as a safety net for dynamically loaded content
setInterval(shrinkAds, 2000);
