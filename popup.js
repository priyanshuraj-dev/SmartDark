// wait until popup.html file is fully loaded
// ensures elements like buttons exist before accessing them
document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("toggle");

  toggleBtn.addEventListener("click", () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      // extract the current tab
      const tab = tabs[0];

      // no tab is active
      if (!tab || !tab.id || !tab.url) return;

      // Ignore restricted Chrome pages
      if (
        tab.url.startsWith("chrome://") ||
        tab.url.startsWith("edge://") ||
        tab.url.startsWith("about:")
      ) {
        return;
      }

      chrome.tabs.sendMessage(
        tab.id,
        { toggleDarkMode: true },
        () => {
          if (chrome.runtime.lastError) {
            // Silently ignore to ignore spam errors
          }
        }
      );
    });
  });
});