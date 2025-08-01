// Background service worker for Tab Roaster 3000

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getTabCount') {
    chrome.tabs.query({}, (tabs) => {
      const tabTitles = tabs.map(tab => tab.title).slice(0, 10); // Get first 10 tab titles
      sendResponse({ 
        tabCount: tabs.length,
        tabTitles: tabTitles
      });
    });
    return true; // Keep the message channel open for async response
  }
});

// Listen for tab updates to keep count current
chrome.tabs.onCreated.addListener(() => {
  // Tab was created
});

chrome.tabs.onRemoved.addListener(() => {
  // Tab was removed
}); 