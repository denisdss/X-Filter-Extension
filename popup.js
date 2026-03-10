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

const elements = {
  token: document.getElementById("token"),
  search: document.getElementById("search"),
  list: document.getElementById("countryList"),
  customTerms: document.getElementById("customTerms"),
  status: document.getElementById("status"),
  clearCache: document.getElementById("clearCache")
};

const state = {
  selectedCountries: new Set(),
  customTerms: [],
  apiBearerToken: "",
  saveTimer: null
};

function setStatus(message) {
  elements.status.textContent = message;
}

function scheduleSaved() {
  clearTimeout(state.saveTimer);
  setStatus("Saving...");
  state.saveTimer = setTimeout(() => setStatus("Saved"), 500);
}

function saveSettings() {
  chrome.storage.sync.set({
    [STORAGE_KEYS.selectedCountries]: Array.from(state.selectedCountries),
    [STORAGE_KEYS.customTerms]: state.customTerms,
    [STORAGE_KEYS.apiBearerToken]: state.apiBearerToken
  });
  scheduleSaved();
}

function parseCustomTerms(value) {
  return value
    .split(",")
    .map((term) => term.trim())
    .filter((term) => term.length > 0);
}

function renderList(filterText) {
  const fragment = document.createDocumentFragment();
  const filter = filterText.trim().toLowerCase();

  COUNTRIES.filter((country) => {
    if (!filter) return true;
    return country.name.toLowerCase().includes(filter) || country.code.toLowerCase().includes(filter);
  }).forEach((country) => {
    const row = document.createElement("label");
    row.className = "country";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = state.selectedCountries.has(country.code);
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        state.selectedCountries.add(country.code);
      } else {
        state.selectedCountries.delete(country.code);
      }
      saveSettings();
    });

    const text = document.createElement("span");
    text.textContent = `${country.name} (${country.code})`;

    row.appendChild(checkbox);
    row.appendChild(text);
    fragment.appendChild(row);
  });

  elements.list.innerHTML = "";
  elements.list.appendChild(fragment);
}

function loadSettings() {
  chrome.storage.sync.get(
    [STORAGE_KEYS.selectedCountries, STORAGE_KEYS.customTerms, STORAGE_KEYS.apiBearerToken],
    (data) => {
      const selected = data[STORAGE_KEYS.selectedCountries] || [];
      const customTerms = data[STORAGE_KEYS.customTerms] || [];
      const token = data[STORAGE_KEYS.apiBearerToken] || "";

      state.selectedCountries = new Set(selected);
      state.customTerms = customTerms;
      state.apiBearerToken = token;

      elements.token.value = token;
      elements.customTerms.value = customTerms.join(", ");

      renderList(elements.search.value || "");
    }
  );
}

function wireEvents() {
  elements.search.addEventListener("input", (event) => {
    renderList(event.target.value);
  });

  elements.token.addEventListener("input", (event) => {
    state.apiBearerToken = event.target.value.trim();
    saveSettings();
  });

  elements.customTerms.addEventListener("input", (event) => {
    state.customTerms = parseCustomTerms(event.target.value);
    saveSettings();
  });

  elements.clearCache.addEventListener("click", () => {
    chrome.runtime.sendMessage({ type: "clearCache" }, () => {
      setStatus("Cache cleared");
    });
  });
}

wireEvents();
loadSettings();
