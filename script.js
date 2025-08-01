// Maattumo Enthengilum? - Tab Roaster 3000
// The most useless and chaotic web app ever created! 🔥

class TabRoaster {
    constructor() {
        this.currentScreen = 'welcome';
        this.tabCount = 0;
        this.tabTitles = [];
        this.tabUrls = [];
        this.tabContent = [];
        this.roastIndex = 0;
        this.audioEnabled = false;
        this.aiApiKey = 'AIzaSyCyZYO41gpGU3ktp1ibbYzBzhAMWNxS1-A'; // Replace with your actual Gemini API key
        
        // Tab content and count based roasts
        this.roasts = {
            low: [
                "Only {count} tabs? Are you even trying to be productive?",
                "Wow, {count} whole tabs. Such restraint!",
                "You call {count} tabs 'multitasking'? That's cute.",
                "Only {count} tabs open? What are you, organized?",
                "Just {count} tabs? Where's the chaos?",
                "You have {count} tabs and you're proud of that?",
                "Only {count} tabs? That's not even a warm-up!",
                "You call {count} tabs 'too many'? That's adorable.",
                "Just {count} tabs? You're missing out on the real tab experience.",
                "Only {count} tabs? That's like having one sock."
            ],
            medium: [
                "Ah, {count} tabs. The sweet spot between organized and chaotic.",
                "{count} tabs? You're getting there, but still too responsible.",
                "You have {count} tabs and you think that's a lot?",
                "{count} tabs is like having one foot in chaos and one in order.",
                "You call {count} tabs 'too many'? That's just getting started!",
                "{count} tabs? You're almost at the fun level!",
                "You have {count} tabs and you're still managing them?",
                "{count} tabs is like having a messy desk - not quite impressive.",
                "You call {count} tabs 'a lot'? That's just warm-up territory.",
                "{count} tabs? You're still in the safe zone."
            ],
            high: [
                "Now we're talking! {count} tabs - you're getting serious about this.",
                "{count} tabs? You're definitely a tab hoarder in training.",
                "You have {count} tabs and you're still functional? Impressive!",
                "{count} tabs is like having a second job managing tabs.",
                "You call {count} tabs 'too many'? That's just getting good!",
                "{count} tabs? You're definitely a multitasker... or just forgetful.",
                "You have {count} tabs and you know what's in each one? Doubtful.",
                "{count} tabs is like having a digital hoarding problem.",
                "You call {count} tabs 'a lot'? That's just the beginning!",
                "{count} tabs? You're definitely not closing tabs anytime soon."
            ],
            extreme: [
                "{count} TABS?! You're not a tab hoarder, you're a tab collector!",
                "You have {count} tabs open and you're still adding more?",
                "{count} tabs is like having a digital museum of procrastination.",
                "You call {count} tabs 'too many'? That's an understatement!",
                "{count} tabs? Your browser is basically a digital landfill.",
                "You have {count} tabs and you think you'll read them all?",
                "{count} tabs is like having a second life in browser tabs.",
                "You call {count} tabs 'a lot'? That's a digital hoarding emergency!",
                "{count} tabs? Your computer must be crying for help.",
                "{count} tabs is like having a PhD in Tab Management."
            ]
        };

        // Tab management advice (still useless but more relevant)
        this.aiAdvice = [
            "Try closing all tabs and reopening them one by one. That'll definitely help! 🤡",
            "Have you considered buying more RAM? More RAM = more tabs! 💾",
            "Maybe you should learn to use bookmarks instead of keeping tabs open forever! 📚",
            "Try using incognito mode. It's like tabs but invisible! 👻",
            "Have you tried turning your computer off and on again? Classic solution! 🔄",
            "Maybe you're just a tab hoarder. Embrace it! 🏠",
            "Try using a different browser. Chrome is so mainstream! 🌐",
            "Have you considered using multiple monitors? More screens = more tabs! 🖥️",
            "Maybe you should learn to multitask better! Or don't, who cares! 🤷‍♂️",
            "Try using voice commands to manage your tabs. Just yell 'CLOSE TAB'! 📢",
            "Have you tried the 'close all tabs except this one' feature? Revolutionary! 🎯",
            "Maybe you should start a tab management blog. Share your wisdom! ✍️",
            "Try organizing tabs by color. Red for urgent, blue for 'maybe later'! 🎨",
            "Have you considered tab therapy? It's a real thing! 🛋️",
            "Maybe you should write a book: 'The Art of Tab Hoarding' 📖"
        ];

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.enableAudio();
    }

    setupEventListeners() {
        // Start button
        document.getElementById('start-btn').addEventListener('click', () => {
            this.showLoadingScreen();
        });

        // History button
        document.getElementById('history-btn').addEventListener('click', () => {
            this.showLoadingScreen();
            setTimeout(() => {
                this.generateHistoryRoast();
            }, 2000);
        });

        // History reset button
        document.getElementById('history-reset-btn').addEventListener('click', () => {
            this.showWelcomeScreen();
        });

        // History new roast button
        document.getElementById('history-new-roast-btn').addEventListener('click', () => {
            this.generateHistoryRoast();
        });

        // History brainrot button
        document.getElementById('history-brainrot-btn').addEventListener('click', async () => {
            const brainrotRoast = await this.generateHistoryBrainrotRoast();
            if (brainrotRoast) {
                const roastElement = document.getElementById('history-text');
                roastElement.textContent = brainrotRoast;
            }
        });

        // Reset button
        document.getElementById('reset-btn').addEventListener('click', () => {
            this.showWelcomeScreen();
        });

        // New roast button
        document.getElementById('new-roast-btn').addEventListener('click', () => {
            this.generateNewRoast();
        });

        // Brainrot button
        document.getElementById('brainrot-btn').addEventListener('click', async () => {
            const brainrotRoast = await this.generateBrainrotRoast();
            if (brainrotRoast) {
                const roastElement = document.getElementById('roast-text');
                roastElement.textContent = brainrotRoast;
            }
        });

        // Enable audio on first interaction
        document.addEventListener('click', () => {
            if (!this.audioEnabled) {
                this.enableAudio();
            }
        }, { once: true });
    }

    showLoadingScreen() {
        this.hideAllScreens();
        document.getElementById('loading-screen').classList.add('active');
        
        // Get actual tab count
        setTimeout(async () => {
            await this.getActualTabCount();
            console.log('Final tab count:', this.tabCount);
            console.log('Tab titles:', this.tabTitles);
            this.showRoastScreen();
        }, 2000);
    }

    async getActualTabCount() {
        try {
            console.log('Checking for Chrome extension context...');
            console.log('chrome object:', typeof chrome !== 'undefined' ? 'exists' : 'not found');
            
            // Check if we're in a Chrome extension context
            if (typeof chrome !== 'undefined' && chrome.tabs) {
                console.log('Direct tabs API available');
                // Direct access to tabs API if available
                const tabs = await chrome.tabs.query({});
                this.tabCount = tabs.length;
                this.tabTitles = tabs.map(tab => tab.title).slice(0, 10);
                this.tabUrls = tabs.map(tab => tab.url).slice(0, 10);
                console.log('Found tabs:', this.tabCount, 'Titles:', this.tabTitles);
                console.log('Tab URLs:', this.tabUrls);
                
                // Skip content extraction - we'll use titles and URLs only
                console.log('⏭️ Skipping content extraction - using titles and URLs only');
            } else if (typeof chrome !== 'undefined' && chrome.runtime) {
                console.log('Using background script for tab count');
                // Use the background script to get tab count
                return new Promise((resolve) => {
                    chrome.runtime.sendMessage({ action: 'getTabCount' }, (response) => {
                        console.log('Background script response:', response);
                        if (response && response.tabCount !== undefined) {
                            this.tabCount = response.tabCount;
                            this.tabTitles = response.tabTitles || [];
                        } else {
                            console.log('No response from background script, using estimate');
                            this.tabCount = this.estimateTabCount();
                            this.tabTitles = [];
                        }
                        resolve();
                    });
                });
            } else {
                console.log('No Chrome extension context, using estimate');
                // Fallback: try to detect tabs using a different method
                this.tabCount = this.estimateTabCount();
                this.tabTitles = [];
            }
        } catch (error) {
            console.log('Error getting tab count:', error);
            this.tabCount = this.estimateTabCount();
            this.tabTitles = [];
        }
    }

    estimateTabCount() {
        // Try to estimate based on browser memory usage or other indicators
        // This is a rough estimate since we can't directly access Chrome's tab API from a webpage
        const memoryInfo = performance.memory;
        if (memoryInfo) {
            // Rough estimation based on memory usage
            const usedMemoryMB = memoryInfo.usedJSHeapSize / (1024 * 1024);
            // Assume roughly 50-100MB per tab
            const estimatedTabs = Math.floor(usedMemoryMB / 75);
            return Math.max(1, Math.min(estimatedTabs, 200)); // Clamp between 1 and 200
        }
        
        // Fallback to a reasonable random number
        return Math.floor(Math.random() * 30) + 5;
    }

    async showRoastScreen() {
        this.hideAllScreens();
        document.getElementById('roast-screen').classList.add('active');
        
        this.updateTabCount();
        await this.generateRoast();
        this.generateAIAdvice();
        this.updateMeme();
    }

    showWelcomeScreen() {
        this.hideAllScreens();
        document.getElementById('welcome-screen').classList.add('active');
        this.tabCount = 0;
    }

    showHistoryScreen() {
        this.hideAllScreens();
        document.getElementById('history-screen').classList.add('active');
        
        this.updateHistoryStats();
        this.generateHistoryAIAdvice();
        this.updateHistoryMeme();
    }

    hideAllScreens() {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
    }

    updateTabCount() {
        const tabCountElement = document.getElementById('tab-count');
        let currentCount = 0;
        
        const countUp = setInterval(() => {
            currentCount++;
            tabCountElement.textContent = currentCount;
            
            if (currentCount >= this.tabCount) {
                clearInterval(countUp);
            }
        }, 50);
    }

    async generateRoast() {
        let roastCategory = 'low';
        
        if (this.tabCount > 40) roastCategory = 'extreme';
        else if (this.tabCount > 25) roastCategory = 'high';
        else if (this.tabCount > 10) roastCategory = 'medium';
        
        const roasts = this.roasts[roastCategory];
        let roast = roasts[Math.floor(Math.random() * roasts.length)];
        
        // Replace {count} placeholder with actual tab count
        roast = roast.replace(/{count}/g, this.tabCount);
        
        // Add tab content analysis
        if (this.tabTitles.length > 0) {
            console.log('🔍 Calling analyzeTabContent...');
            const analysis = await this.analyzeTabContent();
            console.log('📊 Analysis result:', analysis);
            roast += analysis;
        }
        
        const roastElement = document.getElementById('roast-text');
        roastElement.textContent = roast;
    }

    async extractTabContent() {
        console.log('🔍 Starting tab content extraction...');
        this.tabContent = [];
        
        // Try to extract content from tabs we can access
        for (let i = 0; i < Math.min(this.tabUrls.length, 5); i++) {
            try {
                const url = this.tabUrls[i];
                if (url && !url.startsWith('chrome://') && !url.startsWith('chrome-extension://')) {
                    // Inject content script to extract text
                    const content = await this.getTabContent(i);
                    if (content) {
                        console.log(`✅ Extracted content from tab ${i}:`, this.tabTitles[i]);
                        this.tabContent.push({
                            title: this.tabTitles[i],
                            url: url,
                            content: content.substring(0, 500) // Limit content length
                        });
                    } else {
                        console.log(`❌ No content extracted from tab ${i}:`, this.tabTitles[i]);
                    }
                }
            } catch (error) {
                console.log('❌ Could not extract content from tab', i, error);
            }
        }
        console.log('📊 Total extracted content:', this.tabContent.length, 'tabs');
    }

    async getTabContent(tabIndex) {
        return new Promise((resolve) => {
            try {
                chrome.tabs.executeScript(tabIndex, {
                    code: `
                        const text = document.body ? document.body.innerText : '';
                        const title = document.title || '';
                        JSON.stringify({ text: text.substring(0, 1000), title: title });
                    `
                }, (result) => {
                    if (result && result[0]) {
                        try {
                            const data = JSON.parse(result[0]);
                            resolve(data.text);
                        } catch (e) {
                            resolve(null);
                        }
                    } else {
                        resolve(null);
                    }
                });
            } catch (error) {
                resolve(null);
            }
        });
    }

    async analyzeTabContent() {
        let analysis = '\n\n📊 Tab Content Analysis:\n';
        
        // Basic categorization
        const socialMedia = this.tabTitles.filter(title => 
            title.toLowerCase().includes('facebook') || 
            title.toLowerCase().includes('twitter') || 
            title.toLowerCase().includes('instagram') ||
            title.toLowerCase().includes('tiktok') ||
            title.toLowerCase().includes('youtube')
        );
        
        const shopping = this.tabTitles.filter(title => 
            title.toLowerCase().includes('amazon') || 
            title.toLowerCase().includes('ebay') || 
            title.toLowerCase().includes('shop') ||
            title.toLowerCase().includes('buy') ||
            title.toLowerCase().includes('cart')
        );
        
        const work = this.tabTitles.filter(title => 
            title.toLowerCase().includes('google') || 
            title.toLowerCase().includes('stack') || 
            title.toLowerCase().includes('github') ||
            title.toLowerCase().includes('docs') ||
            title.toLowerCase().includes('mail')
        );
        
        const news = this.tabTitles.filter(title => 
            title.toLowerCase().includes('news') || 
            title.toLowerCase().includes('reddit') || 
            title.toLowerCase().includes('blog') ||
            title.toLowerCase().includes('article')
        );
        
        // Add content-specific roasts (shorter and more brutal)
        if (socialMedia.length > 0) {
            analysis += `• ${socialMedia.length} social media tabs - wasting time like a pro! 📱\n`;
        }
        
        if (shopping.length > 0) {
            analysis += `• ${shopping.length} shopping tabs - money burning holes in your pockets! 🛒\n`;
        }
        
        if (work.length > 0) {
            analysis += `• ${work.length} work tabs - pretending to be productive! 💼\n`;
        }
        
        if (news.length > 0) {
            analysis += `• ${news.length} reading tabs - you'll never finish any of these! 📰\n`;
        }
        
        // AI-powered analysis using titles and URLs
        console.log('🤖 Checking if AI roast should be generated...');
        console.log('Tab titles length:', this.tabTitles.length);
        
        if (this.tabTitles.length > 0) {
            console.log('🤖 Generating AI roast...');
            const aiRoast = await this.generateAIContentRoast();
            console.log('🤖 AI roast result:', aiRoast);
            analysis += aiRoast;
        } else {
            console.log('❌ No titles for AI analysis');
        }
        
        // Add random tab title roast (shorter)
        if (this.tabTitles.length > 0) {
            const randomTitle = this.tabTitles[Math.floor(Math.random() * this.tabTitles.length)];
            analysis += `\n🎯 Random tab: "${randomTitle}" - you'll never read this!`;
        }
        
        return analysis;
    }

    async generateAIContentRoast() {
        console.log('🚀 generateAIContentRoast function called!');
        console.log('🔍 Starting AI content roast generation...');
        console.log('API Key exists:', !!this.aiApiKey);
        console.log('API Key value:', this.aiApiKey ? this.aiApiKey.substring(0, 10) + '...' : 'null');
        console.log('Tab content length:', this.tabContent.length);
        console.log('Tab titles available:', this.tabTitles.length);
        
        if (!this.aiApiKey || this.aiApiKey === 'YOUR_GEMINI_API_KEY_HERE') {
            console.log('❌ AI roast skipped - missing API key');
            return '';
        }
        
        if (this.tabTitles.length === 0) {
            console.log('❌ AI roast skipped - no titles available');
            return '';
        }

        try {
            console.log('📊 Preparing titles and URLs for AI analysis...');
            
            // Use tab titles and URLs
            const contentSummary = this.tabTitles.map((title, index) => {
                const url = this.tabUrls[index] || 'No URL available';
                return `Title: ${title}\nURL: ${url}`;
            }).join('\n\n');

            console.log('📝 Content summary:', contentSummary);
            console.log('🌐 Sending to Gemini:', {
                titles: this.tabTitles,
                urls: this.tabUrls,
                contentLength: this.tabContent.length
            });

            const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${this.aiApiKey}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: `You are a SAVAGE browser tab analyst who gives PERSONAL, HUMILIATING roasts. Be ruthless but humanized - make it personal and embarrassing without being overly cruel. Use phrases like "you absolute disaster", "you're so embarrassing", "you're a joke", "you're ridiculous", "you're hopeless", "you're a mess", etc. Make it personal and humiliating but not mean-spirited.

User's open tabs:
${contentSummary}

Generate a PERSONAL, HUMILIATING roast that makes them feel embarrassed about themselves. Be specific about the websites and roast their character. Make it short, sharp, and devastating. Maximum 80 words. Be ruthless but humanized:`
                        }]
                    }],
                    generationConfig: {
                        temperature: 0.9,
                        maxOutputTokens: 100
                    }
                })
            });

            console.log('🌐 Making API request to Gemini...');
            if (response.ok) {
                const data = await response.json();
                console.log('✅ Gemini API response:', data);
                
                if (data.candidates && data.candidates[0] && data.candidates[0].content) {
                    const aiRoast = data.candidates[0].content.parts[0].text;
                    console.log('🤖 Generated AI roast:', aiRoast);
                    return `\n🤖 AI Content Analysis:\n${aiRoast}`;
                } else {
                    console.log('❌ No valid response from Gemini API');
                }
            } else {
                console.log('❌ Gemini API request failed:', response.status, response.statusText);
                const errorText = await response.text();
                console.log('Error details:', errorText);
            }
        } catch (error) {
            console.log('❌ AI analysis failed:', error);
        }

        console.log('❌ Returning empty AI roast');
        return '';
    }

    async generateBrainrotRoast() {
        console.log('🧠 generateBrainrotRoast function called!');
        console.log('🔍 Starting brainrot roast generation...');
        console.log('API Key exists:', !!this.aiApiKey);
        console.log('Tab titles available:', this.tabTitles.length);
        
        if (!this.aiApiKey || this.aiApiKey === 'YOUR_GEMINI_API_KEY_HERE') {
            console.log('❌ Brainrot roast skipped - missing API key');
            return '';
        }
        
        if (this.tabTitles.length === 0) {
            console.log('❌ Brainrot roast skipped - no titles available');
            return '';
        }

        try {
            console.log('🧠 Preparing brainrot analysis...');
            
            // Use tab titles and URLs
            const contentSummary = this.tabTitles.map((title, index) => {
                const url = this.tabUrls[index] || 'No URL available';
                return `Title: ${title}\nURL: ${url}`;
            }).join('\n\n');

            console.log('🧠 Content summary for brainrot:', contentSummary);

            const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${this.aiApiKey}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: `You are a CHAOTIC Gen Alpha browser tab analyst who explains everything in BRAINROT terms while being PERSONAL and HUMILIATING. Use maximum chaos, random capitalization, excessive emojis, and absolute nonsense. Use terms like "skibidi", "sigma", "based", "no cap", "fr fr", "bussin", "slay", "periodt", "bestie", "literally", "vibe", "main character energy", "delulu", "unhinged", "slay queen", "periodt", "no thoughts head empty", "ate", "left no crumbs", "served", "gave", "mother", "father", "sister", "brother", "real", "valid", "ngl", "tbh", "imo", "lowkey", "highkey", "slay", "ate", "left no crumbs", "served", "gave", "mother", "father", "sister", "brother", "skibidi toilet", "fanum tax", "gyat", "ohio", etc. But also be PERSONAL and HUMILIATING - make them feel embarrassed about themselves while being chaotic.

User's open tabs:
${contentSummary}

Generate a PERSONAL, HUMILIATING BRAINROT explanation that makes them feel embarrassed about themselves while being absolutely unhinged and chaotic. Maximum 100 words:`
                        }]
                    }],
                    generationConfig: {
                        temperature: 1.0,
                        maxOutputTokens: 120
                    }
                })
            });

            console.log('🧠 Making brainrot API request to Gemini...');
            if (response.ok) {
                const data = await response.json();
                console.log('✅ Brainrot Gemini API response:', data);
                
                if (data.candidates && data.candidates[0] && data.candidates[0].content) {
                    const brainrotRoast = data.candidates[0].content.parts[0].text;
                    console.log('🧠 Generated brainrot roast:', brainrotRoast);
                    return `\n🧠 BRAINROT ANALYSIS:\n${brainrotRoast}`;
                } else {
                    console.log('❌ No valid brainrot response from Gemini API');
                }
            } else {
                console.log('❌ Brainrot Gemini API request failed:', response.status, response.statusText);
                const errorText = await response.text();
                console.log('Brainrot error details:', errorText);
            }
        } catch (error) {
            console.log('❌ Brainrot analysis failed:', error);
        }

        console.log('❌ Returning empty brainrot roast');
        return '';
    }

    async generateHistoryRoast() {
        console.log('📚 generateHistoryRoast function called!');
        console.log('🔍 Starting history roast generation...');
        
        try {
            // Try to get real history data using Chrome history API
            if (typeof chrome !== 'undefined' && chrome.history) {
                console.log('📚 Using Chrome history API...');
                
                // Get history from the last 24 hours
                const endTime = Date.now();
                const startTime = endTime - (24 * 60 * 60 * 1000); // 24 hours ago
                
                const historyItems = await new Promise((resolve) => {
                    chrome.history.search({
                        text: '',
                        startTime: startTime,
                        endTime: endTime,
                        maxResults: 50
                    }, (results) => {
                        console.log('📚 Chrome history results:', results);
                        resolve(results || []);
                    });
                });
                
                if (historyItems && historyItems.length > 0) {
                    this.tabCount = historyItems.length;
                    this.tabTitles = historyItems.map(item => item.title || 'Unknown Page');
                    this.tabUrls = historyItems.map(item => item.url || '');
                    
                    console.log('📚 Real history data:', historyItems);
                    console.log('📚 History count:', this.tabCount);
                    console.log('📚 History titles:', this.tabTitles);
                } else {
                    console.log('📚 No history data found, using fallback');
                    this.useFallbackHistory();
                }
            } else {
                console.log('📚 Chrome history API not available, using fallback');
                this.useFallbackHistory();
            }
        } catch (error) {
            console.log('📚 Error getting history:', error);
            this.useFallbackHistory();
        }

        // Generate roast based on history
        await this.generateHistoryRoastContent();
        this.showHistoryScreen();
    }

    useFallbackHistory() {
        // Fallback history data when Chrome API is not available
        const fallbackHistory = [
            { title: "YouTube - How to Cook Pasta", url: "https://youtube.com/watch?v=pasta" },
            { title: "Reddit - r/AmItheAsshole", url: "https://reddit.com/r/AITA" },
            { title: "Stack Overflow - JavaScript Error", url: "https://stackoverflow.com/js-error" },
            { title: "Amazon - Random Product", url: "https://amazon.com/product" },
            { title: "Wikipedia - Random Article", url: "https://wikipedia.org/random" },
            { title: "Twitter - Endless Scroll", url: "https://twitter.com/home" },
            { title: "Instagram - More Scrolling", url: "https://instagram.com" },
            { title: "Netflix - What to Watch", url: "https://netflix.com" }
        ];

        this.tabCount = fallbackHistory.length;
        this.tabTitles = fallbackHistory.map(item => item.title);
        this.tabUrls = fallbackHistory.map(item => item.url);

        console.log('📚 Using fallback history data:', fallbackHistory);
    }



    updateHistoryStats() {
        // Calculate stats based on mock history
        const socialCount = document.getElementById('social-count');
        const workCount = document.getElementById('work-count');
        const procrastinationCount = document.getElementById('procrastination-count');
        
        // Mock stats based on the history data
        socialCount.textContent = '3'; // Twitter, Instagram, Reddit
        workCount.textContent = '1'; // Stack Overflow
        procrastinationCount.textContent = '4'; // YouTube, Amazon, Wikipedia, Netflix
    }

    generateHistoryAIAdvice() {
        const adviceElement = document.getElementById('history-ai-advice');
        const adviceOptions = [
            "Your browsing history is a digital diary of procrastination and questionable life choices.",
            "The AI has analyzed your history and found evidence of severe time-wasting syndrome.",
            "Your browser history tells a story of someone who thinks they're productive but isn't.",
            "The AI suggests you might want to reconsider your internet usage patterns.",
            "Your history reveals a pattern of starting productive tasks and then getting distracted."
        ];
        
        const randomAdvice = adviceOptions[Math.floor(Math.random() * adviceOptions.length)];
        adviceElement.textContent = randomAdvice;
    }

    updateHistoryMeme() {
        const memeElement = document.getElementById('history-meme-display');
        const memes = ['📚', '🕰️', '📖', '🔍', '📊', '📈', '📉', '⏰', '💾', '🗂️'];
        const randomMeme = memes[Math.floor(Math.random() * memes.length)];
        memeElement.innerHTML = `<div style="font-size: 3rem;">${randomMeme}</div>`;
    }

    async generateHistoryRoastContent() {
        // Start with just the AI analysis for history - no tab count roasts
        if (this.tabTitles.length > 0) {
            console.log('🔍 Calling analyzeHistoryContent for history...');
            const analysis = await this.analyzeHistoryContent();
            console.log('📊 History analysis result:', analysis);
            
            const roastElement = document.getElementById('history-text');
            roastElement.textContent = analysis;
        } else {
            const roastElement = document.getElementById('history-text');
            roastElement.textContent = "Your browsing history is so pathetic, even the AI is embarrassed to analyze it.";
        }
    }

    async analyzeHistoryContent() {
        console.log('🔍 Starting history content analysis...');
        
        if (!this.aiApiKey || this.aiApiKey === 'YOUR_GEMINI_API_KEY_HERE') {
            console.log('❌ History analysis skipped - missing API key');
            return '';
        }
        
        if (this.tabTitles.length === 0) {
            console.log('❌ History analysis skipped - no titles available');
            return '';
        }

        try {
            console.log('📊 Preparing history titles and URLs for AI analysis...');
            
            // Use history titles and URLs
            const contentSummary = this.tabTitles.map((title, index) => {
                const url = this.tabUrls[index] || 'No URL available';
                return `Title: ${title}\nURL: ${url}`;
            }).join('\n\n');

            console.log('📝 History content summary:', contentSummary);
            console.log('🌐 Sending history to Gemini:', {
                titles: this.tabTitles,
                urls: this.tabUrls,
                contentLength: this.tabContent.length
            });

            const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${this.aiApiKey}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: `You are a SAVAGE browser history analyst who gives PERSONAL, HUMILIATING roasts about their past internet behavior. Be ruthless but humanized - make it personal and embarrassing without being overly cruel. Use phrases like "you absolute disaster", "you're so embarrassing", "you're a joke", "you're ridiculous", "you're hopeless", "you're a mess", "your past is a joke", "you're a digital embarrassment", etc. Make it personal and humiliating but not mean-spirited.

User's browsing history (sites they visited):
${contentSummary}

Generate a PERSONAL, HUMILIATING roast about their past internet behavior that makes them feel embarrassed about themselves. Be specific about the websites they visited and roast their character for their past browsing habits. Make it short, sharp, and devastating. Maximum 80 words. Be ruthless but humanized about their history:`
                        }]
                    }],
                    generationConfig: {
                        temperature: 0.9,
                        maxOutputTokens: 100
                    }
                })
            });

            console.log('🌐 Making history API request to Gemini...');
            if (response.ok) {
                const data = await response.json();
                console.log('✅ History Gemini API response:', data);
                
                if (data.candidates && data.candidates[0] && data.candidates[0].content) {
                    const historyRoast = data.candidates[0].content.parts[0].text;
                    console.log('🤖 Generated history roast:', historyRoast);
                    return `\n🤖 HISTORY ANALYSIS:\n${historyRoast}`;
                } else {
                    console.log('❌ No valid history response from Gemini API');
                }
            } else {
                console.log('❌ History Gemini API request failed:', response.status, response.statusText);
                const errorText = await response.text();
                console.log('History error details:', errorText);
            }
        } catch (error) {
            console.log('❌ History analysis failed:', error);
        }

        console.log('❌ Returning empty history roast');
        return '';
    }

    async generateHistoryBrainrotRoast() {
        console.log('🧠 generateHistoryBrainrotRoast function called!');
        console.log('🔍 Starting history brainrot roast generation...');
        console.log('API Key exists:', !!this.aiApiKey);
        console.log('Tab titles available:', this.tabTitles.length);
        
        if (!this.aiApiKey || this.aiApiKey === 'YOUR_GEMINI_API_KEY_HERE') {
            console.log('❌ History brainrot roast skipped - missing API key');
            return '';
        }
        
        if (this.tabTitles.length === 0) {
            console.log('❌ History brainrot roast skipped - no titles available');
            return '';
        }

        try {
            console.log('🧠 Preparing history brainrot analysis...');
            
            // Use history titles and URLs
            const contentSummary = this.tabTitles.map((title, index) => {
                const url = this.tabUrls[index] || 'No URL available';
                return `Title: ${title}\nURL: ${url}`;
            }).join('\n\n');

            console.log('🧠 History content summary for brainrot:', contentSummary);

            const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${this.aiApiKey}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: `You are a CHAOTIC Gen Alpha browser history analyst who explains everything in BRAINROT terms while being PERSONAL and HUMILIATING about their past. Use maximum chaos, random capitalization, excessive emojis, and absolute nonsense. Use terms like "skibidi", "sigma", "based", "no cap", "fr fr", "bussin", "slay", "periodt", "bestie", "literally", "vibe", "main character energy", "delulu", "unhinged", "slay queen", "periodt", "no thoughts head empty", "ate", "left no crumbs", "served", "gave", "mother", "father", "sister", "brother", "real", "valid", "ngl", "tbh", "imo", "lowkey", "highkey", "slay", "ate", "left no crumbs", "served", "gave", "mother", "father", "sister", "brother", "skibidi toilet", "fanum tax", "gyat", "ohio", etc. But also be PERSONAL and HUMILIATING - make them feel embarrassed about their past while being chaotic.

User's browsing history (sites they visited):
${contentSummary}

Generate a PERSONAL, HUMILIATING BRAINROT explanation about their past internet behavior that makes them feel embarrassed about themselves while being absolutely unhinged and chaotic. Maximum 100 words:`
                        }]
                    }],
                    generationConfig: {
                        temperature: 1.0,
                        maxOutputTokens: 120
                    }
                })
            });

            console.log('🧠 Making history brainrot API request to Gemini...');
            if (response.ok) {
                const data = await response.json();
                console.log('✅ History brainrot Gemini API response:', data);
                
                if (data.candidates && data.candidates[0] && data.candidates[0].content) {
                    const brainrotRoast = data.candidates[0].content.parts[0].text;
                    console.log('🧠 Generated history brainrot roast:', brainrotRoast);
                    return `\n🧠 HISTORY BRAINROT ANALYSIS:\n${brainrotRoast}`;
                } else {
                    console.log('❌ No valid history brainrot response from Gemini API');
                }
            } else {
                console.log('❌ History brainrot Gemini API request failed:', response.status, response.statusText);
                const errorText = await response.text();
                console.log('History brainrot error details:', errorText);
            }
        } catch (error) {
            console.log('❌ History brainrot analysis failed:', error);
        }

        console.log('❌ Returning empty history brainrot roast');
        return '';
    }

    generateNewRoast() {
        this.generateRoast();
        this.generateAIAdvice();
        this.updateMeme();
    }



    generateAIAdvice() {
        const advice = this.aiAdvice[Math.floor(Math.random() * this.aiAdvice.length)];
        document.getElementById('ai-advice').textContent = advice;
    }

    updateMeme() {
        const memes = [
            '🤡', '💀', '🔥', '😎', '🤪', '👻', '🎭', '💩', '🤖', '👾'
        ];
        
        const memeDisplay = document.getElementById('meme-display');
        const randomMeme = memes[Math.floor(Math.random() * memes.length)];
        
        memeDisplay.innerHTML = `<div style="font-size: 3rem;">${randomMeme}</div>`;
    }

    enableAudio() {
        this.audioEnabled = true;
        
        // Try to play a silent audio to enable audio context
        const audio = new Audio();
        audio.src = 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmGgU7k9n1unEiBC13yO/eizEIHWq+8+OWT';
        audio.play().catch(() => {
            // Audio failed to play, that's okay
        });
    }

    playTrollSound() {
        if (this.audioEnabled) {
            const audio = document.getElementById('troll-audio');
            if (audio) {
                audio.currentTime = 0;
                audio.play().catch(() => {
                    // Audio failed to play, that's okay
                });
            }
        }
    }

    playRoastSound() {
        if (this.audioEnabled) {
            const audio = document.getElementById('roast-audio');
            if (audio) {
                audio.currentTime = 0;
                audio.play().catch(() => {
                    // Audio failed to play, that's okay
                });
            }
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TabRoaster();
    
        console.log('🔥 Maattumo Enthengilum? - Tab Roaster 3000 is ready to roast! 🔥');
        console.log('🤡 Welcome to the most useless web app ever created! 🤡');
}); 