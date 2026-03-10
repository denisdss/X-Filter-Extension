const seenArticles = new WeakSet();
let scanTimer = null;

function extractUsername(article) {
  const userNameBlock = article.querySelector('div[data-testid="User-Name"]');
  if (userNameBlock) {
    const link = userNameBlock.querySelector('a[href^="/"]');
    const username = getUsernameFromHref(link && link.getAttribute("href"));
    if (username) return username;
  }

  const links = Array.from(article.querySelectorAll('a[href^="/"]'));
  for (const link of links) {
    const href = link.getAttribute("href");
    const username = getUsernameFromHref(href);
    if (username) return username;
  }

  return null;
}

function getUsernameFromHref(href) {
  if (!href) return null;
  if (href.includes("/status/")) return null;
  const match = href.match(/^\/([A-Za-z0-9_]{1,15})$/);
  return match ? match[1] : null;
}

async function handleArticle(article) {
  if (seenArticles.has(article)) return;
  seenArticles.add(article);

  const username = extractUsername(article);
  if (!username) return;

  try {
    const result = await chrome.runtime.sendMessage({
      type: "checkUserCountry",
      username
    });

    if (result && result.match) {
      article.remove();
    }
  } catch (error) {
    // Ignore errors to keep scrolling smooth.
  }
}

function scanTimeline() {
  const articles = document.querySelectorAll("article");
  articles.forEach((article) => {
    handleArticle(article);
  });
}

function scheduleScan() {
  clearTimeout(scanTimer);
  scanTimer = setTimeout(scanTimeline, 200);
}

const observer = new MutationObserver(() => {
  scheduleScan();
});

observer.observe(document.body, {
  childList: true,
  subtree: true
});

scheduleScan();
