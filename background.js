const COUNTRIES = [
  { code: "US", name: "United States", aliases: ["USA", "U.S.", "United States of America", "America"] },
  { code: "BR", name: "Brazil", aliases: ["Brasil"] },
  { code: "AR", name: "Argentina" },
  { code: "CL", name: "Chile" },
  { code: "CO", name: "Colombia" },
  { code: "PE", name: "Peru" },
  { code: "VE", name: "Venezuela" },
  { code: "UY", name: "Uruguay" },
  { code: "PY", name: "Paraguay" },
  { code: "BO", name: "Bolivia" },
  { code: "EC", name: "Ecuador" },
  { code: "MX", name: "Mexico" },
  { code: "GT", name: "Guatemala" },
  { code: "HN", name: "Honduras" },
  { code: "SV", name: "El Salvador" },
  { code: "NI", name: "Nicaragua" },
  { code: "CR", name: "Costa Rica" },
  { code: "PA", name: "Panama" },
  { code: "CU", name: "Cuba" },
  { code: "DO", name: "Dominican Republic" },
  { code: "PR", name: "Puerto Rico" },
  { code: "HT", name: "Haiti" },
  { code: "JM", name: "Jamaica" },
  { code: "BS", name: "Bahamas" },
  { code: "TT", name: "Trinidad and Tobago" },
  { code: "CA", name: "Canada" },
  { code: "GB", name: "United Kingdom", aliases: ["UK", "Great Britain", "Britain", "England", "Scotland", "Wales", "Northern Ireland"] },
  { code: "IE", name: "Ireland" },
  { code: "FR", name: "France" },
  { code: "DE", name: "Germany", aliases: ["Deutschland"] },
  { code: "ES", name: "Spain", aliases: ["Espana"] },
  { code: "PT", name: "Portugal" },
  { code: "IT", name: "Italy", aliases: ["Italia"] },
  { code: "NL", name: "Netherlands", aliases: ["Holland"] },
  { code: "BE", name: "Belgium" },
  { code: "CH", name: "Switzerland" },
  { code: "AT", name: "Austria" },
  { code: "SE", name: "Sweden" },
  { code: "NO", name: "Norway" },
  { code: "DK", name: "Denmark" },
  { code: "FI", name: "Finland" },
  { code: "IS", name: "Iceland" },
  { code: "PL", name: "Poland" },
  { code: "CZ", name: "Czechia", aliases: ["Czech Republic"] },
  { code: "SK", name: "Slovakia" },
  { code: "HU", name: "Hungary" },
  { code: "RO", name: "Romania" },
  { code: "BG", name: "Bulgaria" },
  { code: "GR", name: "Greece" },
  { code: "TR", name: "Turkey" },
  { code: "UA", name: "Ukraine" },
  { code: "RU", name: "Russia", aliases: ["Russian Federation"] },
  { code: "BY", name: "Belarus" },
  { code: "EE", name: "Estonia" },
  { code: "LV", name: "Latvia" },
  { code: "LT", name: "Lithuania" },
  { code: "HR", name: "Croatia" },
  { code: "SI", name: "Slovenia" },
  { code: "RS", name: "Serbia" },
  { code: "BA", name: "Bosnia and Herzegovina" },
  { code: "MK", name: "North Macedonia" },
  { code: "AL", name: "Albania" },
  { code: "ME", name: "Montenegro" },
  { code: "MD", name: "Moldova" },
  { code: "GE", name: "Georgia" },
  { code: "AM", name: "Armenia" },
  { code: "AZ", name: "Azerbaijan" },
  { code: "IL", name: "Israel" },
  { code: "SA", name: "Saudi Arabia" },
  { code: "AE", name: "United Arab Emirates", aliases: ["UAE"] },
  { code: "QA", name: "Qatar" },
  { code: "KW", name: "Kuwait" },
  { code: "BH", name: "Bahrain" },
  { code: "OM", name: "Oman" },
  { code: "JO", name: "Jordan" },
  { code: "LB", name: "Lebanon" },
  { code: "IQ", name: "Iraq" },
  { code: "IR", name: "Iran" },
  { code: "EG", name: "Egypt" },
  { code: "MA", name: "Morocco" },
  { code: "DZ", name: "Algeria" },
  { code: "TN", name: "Tunisia" },
  { code: "LY", name: "Libya" },
  { code: "ZA", name: "South Africa" },
  { code: "NG", name: "Nigeria" },
  { code: "GH", name: "Ghana" },
  { code: "KE", name: "Kenya" },
  { code: "UG", name: "Uganda" },
  { code: "TZ", name: "Tanzania" },
  { code: "ET", name: "Ethiopia" },
  { code: "SD", name: "Sudan" },
  { code: "SN", name: "Senegal" },
  { code: "CI", name: "Cote d'Ivoire", aliases: ["Ivory Coast"] },
  { code: "CM", name: "Cameroon" },
  { code: "AO", name: "Angola" },
  { code: "MZ", name: "Mozambique" },
  { code: "ZW", name: "Zimbabwe" },
  { code: "ZM", name: "Zambia" },
  { code: "NA", name: "Namibia" },
  { code: "BW", name: "Botswana" },
  { code: "MG", name: "Madagascar" },
  { code: "IN", name: "India" },
  { code: "PK", name: "Pakistan" },
  { code: "BD", name: "Bangladesh" },
  { code: "LK", name: "Sri Lanka" },
  { code: "NP", name: "Nepal" },
  { code: "CN", name: "China" },
  { code: "JP", name: "Japan" },
  { code: "KR", name: "South Korea", aliases: ["Korea", "Republic of Korea"] },
  { code: "KP", name: "North Korea", aliases: ["DPRK"] },
  { code: "TW", name: "Taiwan" },
  { code: "HK", name: "Hong Kong" },
  { code: "SG", name: "Singapore" },
  { code: "MY", name: "Malaysia" },
  { code: "TH", name: "Thailand" },
  { code: "VN", name: "Vietnam" },
  { code: "PH", name: "Philippines" },
  { code: "ID", name: "Indonesia" },
  { code: "AU", name: "Australia" },
  { code: "NZ", name: "New Zealand" }
];

const STORAGE_KEYS = {
  selectedCountries: "selectedCountries",
  customTerms: "customTerms",
  apiBearerToken: "apiBearerToken"
};

const CACHE_KEY = "userCountryCache";
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;

let cachedSettings = {
  selectedCountries: [],
  customTerms: [],
  apiBearerToken: ""
};

function normalizeText(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function buildMatchTokens(settings) {
  const selectedSet = new Set(settings.selectedCountries || []);
  const tokens = [];

  COUNTRIES.forEach((country) => {
    if (!selectedSet.has(country.code)) return;
    tokens.push(country.code);
    tokens.push(country.name);
    if (country.aliases) {
      country.aliases.forEach((alias) => tokens.push(alias));
    }
  });

  (settings.customTerms || []).forEach((term) => {
    tokens.push(term);
  });

  return tokens
    .map((token) => normalizeText(token))
    .filter((token) => token.length > 0);
}

async function loadSettings() {
  return new Promise((resolve) => {
    chrome.storage.sync.get(
      [STORAGE_KEYS.selectedCountries, STORAGE_KEYS.customTerms, STORAGE_KEYS.apiBearerToken],
      (data) => {
        cachedSettings = {
          selectedCountries: data[STORAGE_KEYS.selectedCountries] || [],
          customTerms: data[STORAGE_KEYS.customTerms] || [],
          apiBearerToken: data[STORAGE_KEYS.apiBearerToken] || ""
        };
        resolve(cachedSettings);
      }
    );
  });
}

async function readCache() {
  return new Promise((resolve) => {
    chrome.storage.local.get([CACHE_KEY], (data) => {
      resolve(data[CACHE_KEY] || {});
    });
  });
}

async function writeCache(cache) {
  return new Promise((resolve) => {
    chrome.storage.local.set({ [CACHE_KEY]: cache }, resolve);
  });
}

async function fetchUserLocation(username, token) {
  if (!token) {
    return { location: null, error: "missing_token" };
  }

  const url = `https://api.x.com/2/users/by/username/${encodeURIComponent(
    username
  )}?user.fields=location`;

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  if (!response.ok) {
    return { location: null, error: `http_${response.status}` };
  }

  const payload = await response.json();
  const location = payload && payload.data ? payload.data.location : null;
  return { location: location || null };
}

async function getUserLocation(username, token) {
  const cache = await readCache();
  const cached = cache[username];
  const now = Date.now();

  if (cached && now - cached.fetchedAt < CACHE_TTL_MS) {
    return { location: cached.location, fromCache: true };
  }

  const result = await fetchUserLocation(username, token);

  if (result.location) {
    cache[username] = { location: result.location, fetchedAt: now };
    await writeCache(cache);
  }

  return { location: result.location, error: result.error };
}

async function shouldFilterUser(username) {
  const tokens = buildMatchTokens(cachedSettings);
  if (tokens.length === 0) {
    return { match: false, reason: "no_filters" };
  }

  const { location } = await getUserLocation(username, cachedSettings.apiBearerToken);
  if (!location) {
    return { match: false, reason: "no_location" };
  }

  const normalized = normalizeText(location);
  const matched = tokens.some((token) => normalized.includes(token));

  return { match: matched, location };
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "checkUserCountry") {
    shouldFilterUser(message.username)
      .then((result) => sendResponse(result))
      .catch(() => sendResponse({ match: false, reason: "error" }));
    return true;
  }

  if (message.type === "clearCache") {
    chrome.storage.local.remove([CACHE_KEY], () => sendResponse({ ok: true }));
    return true;
  }

  return false;
});

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName !== "sync") return;
  if (
    changes[STORAGE_KEYS.selectedCountries] ||
    changes[STORAGE_KEYS.customTerms] ||
    changes[STORAGE_KEYS.apiBearerToken]
  ) {
    loadSettings();
  }
});

loadSettings();
