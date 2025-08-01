# Maattumo Enthengilum? - Tab Roaster 3000

A fun Chrome extension that actually reads your Chrome tabs and roasts you in Malayalam! 🔥

## Features

- **Real Tab Counting**: Actually reads your Chrome tabs (no more random numbers!)
- **Content Analysis**: Analyzes the actual content of your open tabs
- **AI-Powered Roasts**: Uses Google Gemini to generate personalized roasts based on your browsing content
- **Smart Categorization**: Automatically categorizes tabs (social media, shopping, work, news)
- **Clean UI**: Simplified, modern interface without excessive animations
- **AI Advice**: Get useless but entertaining AI advice about your tab habits

## Installation

### As a Chrome Extension (Recommended)

1. Download or clone this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked" and select the folder containing these files
5. The extension will appear in your Chrome toolbar
6. Click the extension icon to open the Tab Roaster!

### As a Regular Web App

1. Simply open `index.html` in your browser
2. Note: It will use estimated tab counts since it can't access Chrome's API directly

## How It Works

- **Low Tabs (1-10)**: Mild roasts for the organized ones
- **Medium Tabs (11-25)**: Moderate roasting for casual tab hoarders
- **High Tabs (26-40)**: Serious roasting for tab addicts
- **Extreme Tabs (40+)**: Maximum roasting for the ultimate tab collectors

## Files

- `index.html` - Main app interface
- `script.js` - App logic and tab counting
- `styles.css` - Clean, modern styling
- `manifest.json` - Chrome extension configuration
- `background.js` - Background service worker for tab access
- `content-script.js` - Content script for communication

## Usage

1. Click "Let's Do This! 🔥" to start
2. Wait for the analysis (includes content extraction)
3. See your actual tab count and get AI-powered roasts!
4. Click "Roast Me Again! 🔥" for a new roast
5. Click "Start Over 📚" to go back to start

## AI Integration

To enable AI-powered content analysis:
1. Get a free Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Replace `'YOUR_GEMINI_API_KEY_HERE'` in `script.js` with your actual API key
3. The AI will analyze your tab content and generate personalized roasts

**Note**: API key is hardcoded in the script and never sent to our servers.

## Technical Notes

- Uses Chrome Extension Manifest V3
- Requires "tabs" permission to read actual tab count
- Falls back to memory-based estimation if not running as extension
- Clean, responsive design that works on mobile and desktop

Enjoy getting roasted! 🤡🔥 