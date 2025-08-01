// Content script for Tab Roaster 3000

// Listen for messages from the main script
window.addEventListener('message', (event) => {
  if (event.data.type === 'GET_TAB_COUNT') {
    chrome.runtime.sendMessage({ action: 'getTabCount' }, (response) => {
      window.postMessage({
        type: 'TAB_COUNT_RESPONSE',
        tabCount: response.tabCount
      }, '*');
    });
  }
  
  if (event.data.type === 'EXTRACT_CONTENT') {
    try {
      const content = {
        title: document.title || '',
        text: document.body ? document.body.innerText.substring(0, 1000) : '',
        url: window.location.href
      };
      
      window.postMessage({
        type: 'CONTENT_EXTRACTED',
        content: content
      }, '*');
    } catch (error) {
      console.log('Content extraction failed:', error);
    }
  }
});

// Auto-extract content when page loads
if (document.readyState === 'complete') {
  extractPageContent();
} else {
  window.addEventListener('load', extractPageContent);
}

function extractPageContent() {
  try {
    const content = {
      title: document.title || '',
      text: document.body ? document.body.innerText.substring(0, 1000) : '',
      url: window.location.href
    };
    
    // Store content for later retrieval
    window.tabRoasterContent = content;
  } catch (error) {
    console.log('Auto content extraction failed:', error);
  }
} 