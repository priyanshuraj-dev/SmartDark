function getHost() {
  return window.location.hostname;
}

// Apply dark mode on page load (per site)
chrome.storage.local.get(["darkModeSites"], (result) => {
  const sites = result.darkModeSites || {};
  // this checks current site's hostname present in sites and is truthy - dark mode enable
  if (sites[getHost()]) {
    document.documentElement.classList.add("dark-mode");
  }
});

// Listen for toggle from popup
chrome.runtime.onMessage.addListener((message) => {
  if (!message.toggleDarkMode) return;

  const host = getHost();

  chrome.storage.local.get(["darkModeSites"], (result) => {
    const sites = result.darkModeSites || {};
    const isEnabled = !!sites[host];
    
    if (isEnabled) {
      document.documentElement.classList.remove("dark-mode");
      delete sites[host];
    } else {
      document.documentElement.classList.add("dark-mode");
      sites[host] = true;
    }

    chrome.storage.local.set({ darkModeSites: sites });
  });
});
