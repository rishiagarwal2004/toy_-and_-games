// EduPlay AR Storyteller - Main JavaScript

class EduPlayApp {
    constructor() {
        this.currentLanguage = 'en'; // Always start with English by default
        this.currentScreen = 'home';
        this.currentStory = null;
        this.userProgress = this.loadProgress();
        this.stories = this.initializeStories();
        this.speechSynthesis = window.speechSynthesis;
        this.currentUtterance = null;
        this.isPlaying = false;
        
        this.init();
    }

    init() {
        this.loadLanguagePreference();
        this.setupEventListeners();
        this.initializeIcons();
        this.updateLanguageDisplay();
        this.updateAllText();
        this.renderStories();
        this.updateProgressDisplay();
        this.initializeCharacters();
        
        // Mark first visit
        this.checkFirstVisit();
    }

    checkFirstVisit() {
        // Mark as visited (English is already set as default)
        const hasVisited = localStorage.getItem('eduplay-has-visited');
        if (!hasVisited) {
            localStorage.setItem('eduplay-has-visited', 'true');
        }
    }

    // Language Management
    setupEventListeners() {
        // Language toggle
        document.getElementById('languageToggle').addEventListener('click', () => {
            this.showLanguageModal();
        });

        // Language selection
        document.getElementById('selectEnglish').addEventListener('click', () => {
            this.setLanguage('en');
            this.hideLanguageModal();
        });

        document.getElementById('selectHindi').addEventListener('click', () => {
            this.setLanguage('hi');
            this.hideLanguageModal();
        });

        // Navigation buttons
        document.getElementById('startAR').addEventListener('click', () => {
            this.showScreen('ar');
        });

        document.getElementById('viewStories').addEventListener('click', () => {
            this.showScreen('stories');
        });

        document.getElementById('playGames').addEventListener('click', () => {
            this.showScreen('games');
        });

        document.getElementById('viewProgress').addEventListener('click', () => {
            this.showScreen('progress');
        });

        // Back buttons
        document.getElementById('backToHome').addEventListener('click', () => {
            this.showScreen('home');
        });

        document.getElementById('backFromStories').addEventListener('click', () => {
            this.showScreen('home');
        });

        document.getElementById('backFromGames').addEventListener('click', () => {
            this.showScreen('home');
        });

        document.getElementById('backFromProgress').addEventListener('click', () => {
            this.showScreen('home');
        });

        // Parent dashboard
        document.getElementById('parentView').addEventListener('click', () => {
            this.showScreen('parent');
        });

        document.getElementById('backFromParent').addEventListener('click', () => {
            this.showScreen('progress');
        });

        // AR controls
        document.getElementById('startStory').addEventListener('click', () => {
            this.startStoryMode();
        });
    }

    showLanguageModal() {
        const modal = document.getElementById('languageModal');
        if (modal) {
            modal.classList.remove('hidden');
        }
    }

    hideLanguageModal() {
        const modal = document.getElementById('languageModal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    setLanguage(language) {
        this.currentLanguage = language;
        this.updateLanguageDisplay();
        this.updateAllText();
        
        // Save language preference
        localStorage.setItem('eduplay-language', this.currentLanguage);
    }

    toggleLanguage() {
        this.currentLanguage = this.currentLanguage === 'en' ? 'hi' : 'en';
        this.updateLanguageDisplay();
        this.updateAllText();
        
        // Save language preference
        localStorage.setItem('eduplay-language', this.currentLanguage);
    }

    updateLanguageDisplay() {
        const langFlag = document.getElementById('currentLang');
        const langText = document.getElementById('currentLangText');
        
        if (langFlag) {
            langFlag.textContent = this.currentLanguage === 'en' ? '🇬🇧' : '🇮🇳';
        }
        
        if (langText) {
            langText.textContent = this.currentLanguage === 'en' ? 'EN' : 'HI';
        }
    }

    loadLanguagePreference() {
        // Force English as default language
        this.currentLanguage = 'en';
        localStorage.setItem('eduplay-language', 'en');
        console.log('Language set to English:', this.currentLanguage);
    }

    // Utility function to reset language to English
    resetToEnglish() {
        this.currentLanguage = 'en';
        localStorage.setItem('eduplay-language', 'en');
        this.updateLanguageDisplay();
        this.updateAllText();
    }

    updateAllText() {
        const elements = document.querySelectorAll('[data-en]');
        elements.forEach(element => {
            const enText = element.getAttribute('data-en');
            const hiText = element.getAttribute('data-hi') || enText;
            element.textContent = this.currentLanguage === 'en' ? enText : hiText;
        });
    }

    // Screen Management
    showScreen(screenName) {
        // Hide all screens
        document.getElementById('homeScreen').classList.add('hidden');
        document.getElementById('arScreen').classList.add('hidden');
        document.getElementById('storiesScreen').classList.add('hidden');
        document.getElementById('gamesScreen').classList.add('hidden');
        document.getElementById('progressScreen').classList.add('hidden');
        document.getElementById('parentScreen').classList.add('hidden');

        // Show selected screen
        document.getElementById(screenName + 'Screen').classList.remove('hidden');
        this.currentScreen = screenName;

        // Update character visibility
        this.updateCharacterVisibility();

        // Update AR scene if needed
        if (screenName === 'ar') {
            this.initializeAR();
        }

        // Update parent dashboard data if needed
        if (screenName === 'parent') {
            this.updateParentDashboard();
        }

        // Update games screen if needed
        if (screenName === 'games') {
            this.renderGames();
            this.setupGameCategoryFilters();
        }
    }

    // AR Functionality
    initializeAR() {
        // AR.js is already initialized in the HTML
        // Add character animations and interactions
        this.setupCharacterAnimations();
    }

    setupCharacterAnimations() {
        const character = document.getElementById('storyGuide');
        if (character) {
            // Add bounce animation
            character.classList.add('character-bounce');
            
            // Add click interaction
            character.addEventListener('click', () => {
                this.triggerCharacterReaction('happy');
            });
        }
    }

    triggerCharacterReaction(type) {
        const character = document.getElementById('storyGuide');
        if (!character) return;

        character.classList.remove('character-bounce', 'character-wiggle', 'character-pulse');
        
        switch(type) {
            case 'happy':
                character.classList.add('character-pulse');
                setTimeout(() => {
                    character.classList.remove('character-pulse');
                    character.classList.add('character-bounce');
                }, 1000);
                break;
            case 'thinking':
                character.classList.add('character-wiggle');
                setTimeout(() => {
                    character.classList.remove('character-wiggle');
                    character.classList.add('character-bounce');
                }, 1000);
                break;
        }
    }

    startStoryMode() {
        // This would integrate with the story system
        console.log('Starting story mode in AR');
        this.triggerCharacterReaction('happy');
        
        // For now, show a simple story interface
        this.showStoryInterface();
    }

    showStoryInterface() {
        // Create story overlay
        const storyOverlay = document.createElement('div');
        storyOverlay.className = 'fixed top-4 left-4 right-4 bg-white rounded-2xl p-6 shadow-xl z-50';
        storyOverlay.innerHTML = `
            <div class="text-center">
                <h3 class="text-xl font-bold text-purple-800 mb-4">
                    <span data-en="The Water Cycle Adventure">जल चक्र का रोमांच</span>
                </h3>
                <p class="text-gray-600 mb-4">
                    <span data-en="Let Gyan Mitra tell you about how water travels around our planet!">ग्यान मित्र आपको बताएंगे कि पानी हमारे ग्रह के चारों ओर कैसे यात्रा करता है!</span>
                </p>
                <div class="flex gap-4 justify-center">
                    <button id="playStory" class="btn-primary">
                        <i data-lucide="play" class="w-5 h-5"></i>
                        <span data-en="Play Story">कहानी चलाएं</span>
                    </button>
                    <button id="startQuiz" class="btn-secondary">
                        <i data-lucide="help-circle" class="w-5 h-5"></i>
                        <span data-en="Take Quiz">क्विज़ लें</span>
                    </button>
                    <button id="playGame" class="btn-success">
                        <i data-lucide="gamepad-2" class="w-5 h-5"></i>
                        <span data-en="Play Game">खेल खेलें</span>
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(storyOverlay);
        this.initializeIcons();
        this.updateAllText();
        
        document.getElementById('playStory').addEventListener('click', () => {
            this.playStoryNarration();
            storyOverlay.remove();
        });
        
        document.getElementById('startQuiz').addEventListener('click', () => {
            this.startQuiz(this.getWaterCycleQuiz());
            storyOverlay.remove();
        });
        
        document.getElementById('playGame').addEventListener('click', () => {
            this.startThinkingGame('memory');
            storyOverlay.remove();
        });
    }

    playStoryNarration() {
        // Simulate story narration with character animations
        this.triggerCharacterReaction('happy');
        
        // Get story content based on current story
        const storyContent = this.getStoryContent(this.currentStory.id);
        
        // Show story text overlay with audio controls
        const storyText = document.createElement('div');
        storyText.className = 'fixed top-4 left-4 right-4 bg-white rounded-2xl p-6 shadow-xl z-50 max-h-[90vh] overflow-y-auto';
        storyText.innerHTML = `
            <div class="text-center">
                <h3 class="text-xl font-bold text-purple-800 mb-4">
                    ${storyContent.title[this.currentLanguage]}
                </h3>
                
                <!-- Audio Controls -->
                <div class="flex justify-center gap-2 mb-6">
                    <button id="playAudio" class="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2">
                        <i data-lucide="play" class="w-4 h-4"></i>
                        <span data-en="Play Story">कहानी चलाएं</span>
                    </button>
                    <button id="pauseAudio" class="bg-yellow-600 text-white px-4 py-2 rounded-lg flex items-center gap-2" disabled>
                        <i data-lucide="pause" class="w-4 h-4"></i>
                        <span data-en="Pause">रोकें</span>
                    </button>
                    <button id="stopAudio" class="bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2" disabled>
                        <i data-lucide="square" class="w-4 h-4"></i>
                        <span data-en="Stop">बंद करें</span>
                    </button>
                </div>
                
                <div class="text-lg text-gray-700 mb-6 leading-relaxed">
                    ${storyContent.content.map(paragraph => `
                        <p class="mb-4">${paragraph[this.currentLanguage]}</p>
                    `).join('')}
                </div>
                
                <div class="flex gap-4 justify-center flex-wrap">
                    <button id="continueToQuiz" class="btn-primary">
                        <i data-lucide="help-circle" class="w-5 h-5"></i>
                        <span data-en="Take Quiz">क्विज़ लें</span>
                    </button>
                    <button id="continueToGame" class="btn-success">
                        <i data-lucide="gamepad-2" class="w-5 h-5"></i>
                        <span data-en="Play Game">खेल खेलें</span>
                    </button>
                    <button id="closeStory" class="btn-outline">
                        <i data-lucide="x" class="w-5 h-5"></i>
                        <span data-en="Close">बंद करें</span>
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(storyText);
        this.initializeIcons();
        this.updateAllText();
        
        // Setup audio controls
        document.getElementById('playAudio').addEventListener('click', () => {
            const fullStory = storyContent.content.map(p => p[this.currentLanguage]).join(' ');
            this.speakText(fullStory);
        });
        
        document.getElementById('pauseAudio').addEventListener('click', () => {
            this.pauseSpeaking();
        });
        
        document.getElementById('stopAudio').addEventListener('click', () => {
            this.stopSpeaking();
        });
        
        document.getElementById('continueToQuiz').addEventListener('click', () => {
            this.stopSpeaking();
            this.startQuiz(this.getQuizForStory(this.currentStory.id));
            storyText.remove();
        });
        
        document.getElementById('continueToGame').addEventListener('click', () => {
            this.stopSpeaking();
            this.startThinkingGame(this.getGameForStory(this.currentStory.id));
            storyText.remove();
        });
        
        document.getElementById('closeStory').addEventListener('click', () => {
            this.stopSpeaking();
            storyText.remove();
        });
    }

    getStoryContent(storyId) {
        const stories = {
            'water-cycle': {
                title: {
                    en: 'The Water Cycle Adventure',
                    hi: 'जल चक्र का रोमांच'
                },
                content: [
                    {
                        en: "Once upon a time, there was a tiny water droplet named Droplet who lived in the ocean. She loved to play with her friends in the big blue sea!",
                        hi: "एक समय की बात है, समुद्र में एक छोटी सी पानी की बूंद रहती थी जिसका नाम ड्रॉपलेट था। वह बड़े नीले समुद्र में अपने दोस्तों के साथ खेलना पसंद करती थी!"
                    },
                    {
                        en: "One sunny day, the sun's warm rays made Droplet feel so light and happy that she started to rise up into the sky as water vapor. 'I'm flying!' she shouted with joy!",
                        hi: "एक धूप वाले दिन, सूरज की गर्म किरणों ने ड्रॉपलेट को इतना हल्का और खुश महसूस कराया कि वह जल वाष्प के रूप में आकाश में उठने लगी। 'मैं उड़ रही हूं!' वह खुशी से चिल्लाई!"
                    },
                    {
                        en: "High up in the sky, Droplet joined other water droplets to form beautiful white clouds. 'Look at us! We're like fluffy cotton balls!' she giggled.",
                        hi: "आकाश में ऊपर, ड्रॉपलेट ने सुंदर सफेद बादल बनाने के लिए अन्य पानी की बूंदों के साथ मिल गई। 'हमें देखो! हम रूई के गोले जैसे हैं!' वह हंसी।"
                    },
                    {
                        en: "When the clouds became heavy and dark, Droplet fell back to Earth as gentle rain, completing her amazing journey! She was ready to start the adventure all over again!",
                        hi: "जब बादल भारी और काले हो गए, तो ड्रॉपलेट कोमल बारिश के रूप में वापस पृथ्वी पर गिर गई, अपनी अद्भुत यात्रा पूरी करते हुए! वह फिर से रोमांच शुरू करने के लिए तैयार थी!"
                    }
                ]
            },
            'mahabharata': {
                title: {
                    en: 'The Great Mahabharata Adventure',
                    hi: 'महाभारत का महान रोमांच'
                },
                content: [
                    {
                        en: "Long ago, in the kingdom of Hastinapur, there lived five brave brothers called the Pandavas. They were Yudhishthira, Bhima, Arjuna, Nakula, and Sahadeva. They were known for their courage and wisdom!",
                        hi: "बहुत पहले, हस्तिनापुर के राज्य में, पांडव नाम के पांच बहादुर भाई रहते थे। वे युधिष्ठिर, भीम, अर्जुन, नकुल और सहदेव थे। वे अपने साहस और बुद्धि के लिए जाने जाते थे!"
                    },
                    {
                        en: "Their cousins, the Kauravas, were jealous of the Pandavas' goodness. Duryodhana, the eldest Kaurava, always tried to trouble them. But the Pandavas never gave up!",
                        hi: "उनके चचेरे भाई, कौरव, पांडवों की अच्छाई से जलते थे। सबसे बड़े कौरव दुर्योधन हमेशा उन्हें परेशान करने की कोशिश करता था। लेकिन पांडव कभी हार नहीं मानते थे!"
                    },
                    {
                        en: "The greatest battle of all time was about to begin! Lord Krishna became Arjuna's charioteer and guide. 'Remember, Arjuna,' he said, 'Always choose what is right, not what is easy!'",
                        hi: "सबसे बड़ी लड़ाई शुरू होने वाली थी! भगवान कृष्ण अर्जुन के सारथी और गुरु बन गए। 'याद रखो, अर्जुन,' उन्होंने कहा, 'हमेशा सही चुनाव करो, आसान नहीं!'"
                    },
                    {
                        en: "After 18 days of the great war, truth and righteousness won! The Pandavas ruled with love and justice, teaching us that good always triumphs over evil!",
                        hi: "18 दिनों की महान लड़ाई के बाद, सत्य और धर्म की जीत हुई! पांडवों ने प्रेम और न्याय के साथ शासन किया, हमें सिखाते हुए कि अच्छाई हमेशा बुराई पर विजय पाती है!"
                    }
                ]
            },
            'ramayana': {
                title: {
                    en: 'The Ramayana Quest',
                    hi: 'रामायण की खोज'
                },
                content: [
                    {
                        en: "In the beautiful kingdom of Ayodhya, there lived a kind and brave prince named Rama. He was loved by everyone for his goodness and courage!",
                        hi: "सुंदर अयोध्या के राज्य में, राम नाम का एक दयालु और बहादुर राजकुमार रहता था। वे अपनी अच्छाई और साहस के लिए सभी के प्यारे थे!"
                    },
                    {
                        en: "One day, the evil demon king Ravana kidnapped Rama's beloved wife Sita and took her to Lanka. Rama was very sad, but he didn't give up!",
                        hi: "एक दिन, बुरे राक्षस राजा रावण ने राम की प्यारी पत्नी सीता का अपहरण कर लिया और उन्हें लंका ले गया। राम बहुत दुखी थे, लेकिन उन्होंने हार नहीं मानी!"
                    },
                    {
                        en: "Rama, along with his loyal brother Lakshmana and the brave monkey warrior Hanuman, set out on a great journey to rescue Sita. They crossed rivers, climbed mountains, and faced many challenges!",
                        hi: "राम, अपने वफादार भाई लक्ष्मण और बहादुर बंदर योद्धा हनुमान के साथ, सीता को बचाने के लिए एक महान यात्रा पर निकले। उन्होंने नदियां पार कीं, पहाड़ों पर चढ़े, और कई चुनौतियों का सामना किया!"
                    },
                    {
                        en: "After a great battle with Ravana, Rama rescued Sita and returned to Ayodhya as a hero! The people celebrated with joy, and Rama became a great king who ruled with love and wisdom!",
                        hi: "रावण के साथ एक महान युद्ध के बाद, राम ने सीता को बचाया और एक नायक के रूप में अयोध्या लौटे! लोगों ने खुशी से उत्सव मनाया, और राम एक महान राजा बने जिन्होंने प्रेम और बुद्धि के साथ शासन किया!"
                    }
                ]
            }
        };
        
        return stories[storyId] || stories['water-cycle'];
    }

    getQuizForStory(storyId) {
        const quizzes = {
            'water-cycle': this.getWaterCycleQuiz(),
            'mahabharata': this.getMahabharataQuiz(),
            'ramayana': this.getRamayanaQuiz()
        };
        
        return quizzes[storyId] || this.getWaterCycleQuiz();
    }

    getGameForStory(storyId) {
        const games = {
            'water-cycle': 'memory',
            'mahabharata': 'sequence',
            'ramayana': 'pattern'
        };
        
        return games[storyId] || 'memory';
    }

    getWaterCycleQuiz() {
        return [
            {
                question: {
                    en: "What happens to water when the sun heats it up?",
                    hi: "जब सूरज पानी को गर्म करता है तो क्या होता है?"
                },
                options: [
                    { en: "It becomes ice", hi: "यह बर्फ बन जाता है" },
                    { en: "It becomes water vapor", hi: "यह जल वाष्प बन जाता है" },
                    { en: "It disappears", hi: "यह गायब हो जाता है" },
                    { en: "It becomes snow", hi: "यह बर्फ बन जाता है" }
                ],
                correctAnswer: 1
            },
            {
                question: {
                    en: "What do water droplets form in the sky?",
                    hi: "आकाश में पानी की बूंदें क्या बनाती हैं?"
                },
                options: [
                    { en: "Rainbows", hi: "इंद्रधनुष" },
                    { en: "Clouds", hi: "बादल" },
                    { en: "Stars", hi: "तारे" },
                    { en: "Lightning", hi: "बिजली" }
                ],
                correctAnswer: 1
            },
            {
                question: {
                    en: "What happens when clouds become heavy?",
                    hi: "जब बादल भारी हो जाते हैं तो क्या होता है?"
                },
                options: [
                    { en: "They float higher", hi: "वे ऊपर तैरते हैं" },
                    { en: "They disappear", hi: "वे गायब हो जाते हैं" },
                    { en: "They fall as rain", hi: "वे बारिश के रूप में गिरते हैं" },
                    { en: "They become bigger", hi: "वे बड़े हो जाते हैं" }
                ],
                correctAnswer: 2
            }
        ];
    }

    getMahabharataQuiz() {
        return [
            {
                question: {
                    en: "How many Pandava brothers were there?",
                    hi: "पांडव भाइयों की संख्या कितनी थी?"
                },
                options: [
                    { en: "Three", hi: "तीन" },
                    { en: "Five", hi: "पांच" },
                    { en: "Seven", hi: "सात" },
                    { en: "Nine", hi: "नौ" }
                ],
                correctAnswer: 1
            },
            {
                question: {
                    en: "Who was Arjuna's charioteer in the great war?",
                    hi: "महान युद्ध में अर्जुन का सारथी कौन था?"
                },
                options: [
                    { en: "Lakshmana", hi: "लक्ष्मण" },
                    { en: "Lord Krishna", hi: "भगवान कृष्ण" },
                    { en: "Hanuman", hi: "हनुमान" },
                    { en: "Rama", hi: "राम" }
                ],
                correctAnswer: 1
            },
            {
                question: {
                    en: "What did the Pandavas teach us?",
                    hi: "पांडवों ने हमें क्या सिखाया?"
                },
                options: [
                    { en: "To be selfish", hi: "स्वार्थी बनना" },
                    { en: "Good always wins", hi: "अच्छाई हमेशा जीतती है" },
                    { en: "To fight always", hi: "हमेशा लड़ना" },
                    { en: "To be afraid", hi: "डरना" }
                ],
                correctAnswer: 1
            }
        ];
    }

    getRamayanaQuiz() {
        return [
            {
                question: {
                    en: "Who kidnapped Sita?",
                    hi: "सीता का अपहरण किसने किया था?"
                },
                options: [
                    { en: "Ravana", hi: "रावण" },
                    { en: "Kumbhakarna", hi: "कुंभकर्ण" },
                    { en: "Indrajit", hi: "इंद्रजीत" },
                    { en: "Vibhishana", hi: "विभीषण" }
                ],
                correctAnswer: 0
            },
            {
                question: {
                    en: "Who helped Rama rescue Sita?",
                    hi: "सीता को बचाने में राम की किसने मदद की?"
                },
                options: [
                    { en: "Only Lakshmana", hi: "केवल लक्ष्मण" },
                    { en: "Lakshmana and Hanuman", hi: "लक्ष्मण और हनुमान" },
                    { en: "Only Hanuman", hi: "केवल हनुमान" },
                    { en: "Nobody", hi: "कोई नहीं" }
                ],
                correctAnswer: 1
            },
            {
                question: {
                    en: "What kind of king did Rama become?",
                    hi: "राम कैसे राजा बने?"
                },
                options: [
                    { en: "Cruel", hi: "क्रूर" },
                    { en: "Loving and wise", hi: "प्रेमपूर्ण और बुद्धिमान" },
                    { en: "Lazy", hi: "आलसी" },
                    { en: "Angry", hi: "गुस्सैल" }
                ],
                correctAnswer: 1
            }
        ];
    }

    // Story System
    initializeStories() {
        return [
            {
                id: 'water-cycle',
                title: {
                    en: 'The Water Cycle Adventure',
                    hi: 'जल चक्र का रोमांच'
                },
                description: {
                    en: 'Learn how water travels around our planet!',
                    hi: 'जानें कि पानी हमारे ग्रह के चारों ओर कैसे यात्रा करता है!'
                },
                icon: '💧',
                completed: false,
                difficulty: 'easy',
                category: 'science'
            },
            {
                id: 'mahabharata',
                title: {
                    en: 'The Great Mahabharata Adventure',
                    hi: 'महाभारत का महान रोमांच'
                },
                description: {
                    en: 'Join the Pandavas in their epic journey of courage and wisdom!',
                    hi: 'पांडवों के साहस और बुद्धि के महाकाव्य यात्रा में शामिल हों!'
                },
                icon: '🏹',
                completed: false,
                difficulty: 'medium',
                category: 'mythology'
            },
            {
                id: 'ramayana',
                title: {
                    en: 'The Ramayana Quest',
                    hi: 'रामायण की खोज'
                },
                description: {
                    en: 'Follow Lord Rama on his journey to rescue Sita!',
                    hi: 'सीता को बचाने के लिए भगवान राम की यात्रा का अनुसरण करें!'
                },
                icon: '🕉️',
                completed: false,
                difficulty: 'medium',
                category: 'mythology'
            },
            {
                id: 'numbers-history',
                title: {
                    en: 'The History of Numbers',
                    hi: 'संख्याओं का इतिहास'
                },
                description: {
                    en: 'Discover how humans learned to count!',
                    hi: 'खोजें कि मनुष्यों ने गिनना कैसे सीखा!'
                },
                icon: '🔢',
                completed: false,
                difficulty: 'medium',
                category: 'mathematics'
            },
            {
                id: 'solar-system',
                title: {
                    en: 'Our Solar System',
                    hi: 'हमारा सौर मंडल'
                },
                description: {
                    en: 'Explore the planets in our cosmic neighborhood!',
                    hi: 'हमारे ब्रह्मांडीय पड़ोस में ग्रहों का अन्वेषण करें!'
                },
                icon: '🪐',
                completed: false,
                difficulty: 'easy',
                category: 'science'
            }
        ];
    }

    renderStories() {
        const storiesContainer = document.querySelector('#storiesScreen .grid');
        if (!storiesContainer) return;

        storiesContainer.innerHTML = '';
        
        this.stories.forEach(story => {
            const storyCard = document.createElement('div');
            storyCard.className = `story-card ${story.completed ? 'completed' : ''}`;
            storyCard.innerHTML = `
                <div class="text-center">
                    <div class="text-4xl mb-4">${story.icon}</div>
                    <h3 class="text-xl font-bold text-gray-800 mb-2">
                        ${story.title[this.currentLanguage]}
                    </h3>
                    <p class="text-gray-600 mb-4">
                        ${story.description[this.currentLanguage]}
                    </p>
                    <div class="flex justify-center gap-2 mb-4">
                        <span class="badge ${story.difficulty === 'easy' ? 'badge-new' : story.difficulty === 'medium' ? 'badge-special' : 'badge'}">
                            ${story.difficulty === 'easy' ? (this.currentLanguage === 'en' ? 'Easy' : 'आसान') : 
                              story.difficulty === 'medium' ? (this.currentLanguage === 'en' ? 'Medium' : 'मध्यम') : 
                              (this.currentLanguage === 'en' ? 'Hard' : 'कठिन')}
                        </span>
                        ${story.completed ? '<span class="badge badge-new">✓ ' + (this.currentLanguage === 'en' ? 'Completed' : 'पूर्ण') + '</span>' : ''}
                    </div>
                    <button class="btn-primary w-full" onclick="app.playStory('${story.id}')">
                        <i data-lucide="play" class="w-5 h-5"></i>
                        <span data-en="Play Story">कहानी चलाएं</span>
                    </button>
                </div>
            `;
            
            storiesContainer.appendChild(storyCard);
        });
        
        this.initializeIcons();
        this.updateAllText();
    }

    playStory(storyId) {
        const story = this.stories.find(s => s.id === storyId);
        if (!story) return;

        this.currentStory = story;
        this.showScreen('ar');
        
        // Start the story experience
        setTimeout(() => {
            this.showStoryInterface();
        }, 1000);
    }

    // Progress Management
    loadProgress() {
        const saved = localStorage.getItem('eduplay-progress');
        return saved ? JSON.parse(saved) : {
            storiesCompleted: 0,
            quizzesPassed: 0,
            badgesEarned: 0,
            achievements: []
        };
    }

    saveProgress() {
        localStorage.setItem('eduplay-progress', JSON.stringify(this.userProgress));
    }

    updateProgressDisplay() {
        document.getElementById('storiesCompleted').textContent = this.userProgress.storiesCompleted;
        document.getElementById('quizzesPassed').textContent = this.userProgress.quizzesPassed;
        document.getElementById('badgesEarned').textContent = this.userProgress.badgesEarned;
        
        this.renderAchievements();
    }

    updateParentDashboard() {
        // Update parent-specific progress data
        document.getElementById('parentQuizzesPassed').textContent = this.userProgress.quizzesPassed;
        
        // Update completion dates
        const waterCycleDate = document.getElementById('waterCycleDate');
        if (this.userProgress.storiesCompleted > 0) {
            waterCycleDate.textContent = new Date().toLocaleDateString();
        } else {
            waterCycleDate.textContent = this.currentLanguage === 'en' ? 'Not completed' : 'पूर्ण नहीं हुआ';
        }
    }

    renderAchievements() {
        const achievementsList = document.getElementById('achievementsList');
        if (!achievementsList) return;

        if (this.userProgress.achievements.length === 0) {
            achievementsList.innerHTML = `
                <div class="text-gray-500 text-center py-4">
                    <span data-en="No achievements yet. Start learning to earn badges!">अभी तक कोई उपलब्धि नहीं। बैज अर्जित करने के लिए सीखना शुरू करें!</span>
                </div>
            `;
        } else {
            achievementsList.innerHTML = this.userProgress.achievements.map(achievement => `
                <div class="flex items-center gap-3 p-3 bg-yellow-50 rounded-xl">
                    <div class="text-2xl">${achievement.icon}</div>
                    <div>
                        <div class="font-semibold text-gray-800">${achievement.title[this.currentLanguage]}</div>
                        <div class="text-sm text-gray-600">${achievement.description[this.currentLanguage]}</div>
                    </div>
                </div>
            `).join('');
        }
        
        this.updateAllText();
    }

    addAchievement(achievement) {
        this.userProgress.achievements.push(achievement);
        this.userProgress.badgesEarned++;
        this.saveProgress();
        this.updateProgressDisplay();
    }

    completeStory(storyId) {
        const story = this.stories.find(s => s.id === storyId);
        if (story && !story.completed) {
            story.completed = true;
            this.userProgress.storiesCompleted++;
            this.saveProgress();
            this.updateProgressDisplay();
            this.renderStories();
            
            // Add achievement
            this.addAchievement({
                icon: '🎉',
                title: {
                    en: 'First Story Complete!',
                    hi: 'पहली कहानी पूरी!'
                },
                description: {
                    en: 'You completed your first educational story!',
                    hi: 'आपने अपनी पहली शैक्षिक कहानी पूरी की!'
                }
            });
        }
    }

    // Audio Storytelling Functions
    speakText(text, language = null) {
        if (this.currentUtterance) {
            this.speechSynthesis.cancel();
        }

        const utterance = new SpeechSynthesisUtterance(text);
        const lang = language || (this.currentLanguage === 'en' ? 'en-US' : 'hi-IN');
        
        utterance.lang = lang;
        utterance.rate = 0.8;
        utterance.pitch = 1.1;
        utterance.volume = 0.9;

        // Try to use a child-friendly voice
        const voices = this.speechSynthesis.getVoices();
        const childVoice = voices.find(voice => 
            voice.lang.startsWith(lang.split('-')[0]) && 
            (voice.name.includes('Female') || voice.name.includes('Woman') || voice.name.includes('Girl'))
        );
        
        if (childVoice) {
            utterance.voice = childVoice;
        }

        utterance.onstart = () => {
            this.isPlaying = true;
            this.updateAudioControls();
        };

        utterance.onend = () => {
            this.isPlaying = false;
            this.updateAudioControls();
        };

        utterance.onerror = () => {
            this.isPlaying = false;
            this.updateAudioControls();
        };

        this.currentUtterance = utterance;
        this.speechSynthesis.speak(utterance);
    }

    stopSpeaking() {
        if (this.speechSynthesis.speaking) {
            this.speechSynthesis.cancel();
        }
        this.isPlaying = false;
        this.updateAudioControls();
    }

    pauseSpeaking() {
        if (this.speechSynthesis.speaking && !this.speechSynthesis.paused) {
            this.speechSynthesis.pause();
            this.isPlaying = false;
            this.updateAudioControls();
        }
    }

    resumeSpeaking() {
        if (this.speechSynthesis.paused) {
            this.speechSynthesis.resume();
            this.isPlaying = true;
            this.updateAudioControls();
        }
    }

    updateAudioControls() {
        const playBtn = document.getElementById('playAudio');
        const pauseBtn = document.getElementById('pauseAudio');
        const stopBtn = document.getElementById('stopAudio');
        
        if (playBtn) playBtn.disabled = this.isPlaying;
        if (pauseBtn) pauseBtn.disabled = !this.isPlaying;
        if (stopBtn) stopBtn.disabled = !this.isPlaying;
    }

    // Games System
    initializeGames() {
        return [
            // Arcade Games
            {
                id: 'snake-game',
                title: {
                    en: 'Snake Adventure',
                    hi: 'स्नेक रोमांच'
                },
                description: {
                    en: 'Control the snake and eat food to grow!',
                    hi: 'सांप को नियंत्रित करें और बढ़ने के लिए भोजन खाएं!'
                },
                icon: '🐍',
                category: 'arcade',
                difficulty: 'medium',
                type: 'snake'
            },
            {
                id: 'tetris-game',
                title: {
                    en: 'Block Puzzle',
                    hi: 'ब्लॉक पहेली'
                },
                description: {
                    en: 'Arrange falling blocks to clear lines!',
                    hi: 'लाइनों को साफ करने के लिए गिरते ब्लॉकों को व्यवस्थित करें!'
                },
                icon: '🧩',
                category: 'arcade',
                difficulty: 'hard',
                type: 'tetris'
            },
            {
                id: 'pacman-game',
                title: {
                    en: 'Pac-Man Adventure',
                    hi: 'पैक-मैन रोमांच'
                },
                description: {
                    en: 'Eat dots and avoid ghosts in the maze!',
                    hi: 'भूलभुलैया में डॉट्स खाएं और भूतों से बचें!'
                },
                icon: '👻',
                category: 'arcade',
                difficulty: 'medium',
                type: 'pacman'
            },
            
            // Action Games
            {
                id: 'space-shooter',
                title: {
                    en: 'Space Shooter',
                    hi: 'अंतरिक्ष शूटर'
                },
                description: {
                    en: 'Shoot asteroids and aliens in space!',
                    hi: 'अंतरिक्ष में क्षुद्रग्रहों और एलियंस को गोली मारें!'
                },
                icon: '🚀',
                category: 'action',
                difficulty: 'medium',
                type: 'shooter'
            },
            {
                id: 'racing-game',
                title: {
                    en: 'Car Racing',
                    hi: 'कार रेसिंग'
                },
                description: {
                    en: 'Race your car and avoid obstacles!',
                    hi: 'अपनी कार से दौड़ें और बाधाओं से बचें!'
                },
                icon: '🏎️',
                category: 'action',
                difficulty: 'easy',
                type: 'racing'
            },
            {
                id: 'jumping-game',
                title: {
                    en: 'Jumping Adventure',
                    hi: 'कूदने का रोमांच'
                },
                description: {
                    en: 'Jump over obstacles and collect coins!',
                    hi: 'बाधाओं पर कूदें और सिक्के इकट्ठा करें!'
                },
                icon: '🦘',
                category: 'action',
                difficulty: 'easy',
                type: 'jumping'
            },
            
            // Puzzle Games
            {
                id: 'match-3-game',
                title: {
                    en: 'Match 3 Puzzle',
                    hi: 'मैच 3 पहेली'
                },
                description: {
                    en: 'Match 3 or more gems to clear them!',
                    hi: 'उन्हें साफ करने के लिए 3 या अधिक रत्नों को मिलाएं!'
                },
                icon: '💎',
                category: 'puzzle',
                difficulty: 'medium',
                type: 'match3'
            },
            {
                id: 'bubble-shooter',
                title: {
                    en: 'Bubble Shooter',
                    hi: 'बबल शूटर'
                },
                description: {
                    en: 'Shoot bubbles to match colors!',
                    hi: 'रंगों को मिलाने के लिए बुलबुले शूट करें!'
                },
                icon: '🫧',
                category: 'puzzle',
                difficulty: 'easy',
                type: 'bubble'
            },
            {
                id: 'block-breaker',
                title: {
                    en: 'Block Breaker',
                    hi: 'ब्लॉक ब्रेकर'
                },
                description: {
                    en: 'Break all blocks with your ball!',
                    hi: 'अपनी गेंद से सभी ब्लॉक तोड़ें!'
                },
                icon: '🎯',
                category: 'puzzle',
                difficulty: 'medium',
                type: 'breaker'
            },
            
            // Educational Games
            {
                id: 'math-racer',
                title: {
                    en: 'Math Racer',
                    hi: 'गणित रेसर'
                },
                description: {
                    en: 'Solve math problems while racing!',
                    hi: 'दौड़ते समय गणित की समस्याओं को हल करें!'
                },
                icon: '🏃‍♂️',
                category: 'educational',
                difficulty: 'medium',
                type: 'math-racer'
            },
            {
                id: 'math-quest-treasure',
                title: {
                    en: 'Math Quest: Treasure Hunt',
                    hi: 'गणित खोज: खजाना शिकार'
                },
                description: {
                    en: 'Solve math problems to find treasures and unlock new levels!',
                    hi: 'खजाने खोजने और नए स्तर खोलने के लिए गणित की समस्याओं को हल करें!'
                },
                icon: '🗺️',
                category: 'educational',
                difficulty: 'easy',
                type: 'math-quest'
            },
            {
                id: 'word-builder-challenge',
                title: {
                    en: 'Word Builder Challenge',
                    hi: 'शब्द निर्माण चुनौती'
                },
                description: {
                    en: 'Drag falling letters to build words! Improve your vocabulary and spelling skills.',
                    hi: 'शब्द बनाने के लिए गिरते अक्षरों को खींचें! अपनी शब्दावली और वर्तनी कौशल में सुधार करें।'
                },
                icon: '🔤',
                category: 'educational',
                difficulty: 'medium',
                type: 'word-builder'
            },
            {
                id: 'word-hunt',
                title: {
                    en: 'Word Hunt',
                    hi: 'शब्द खोज'
                },
                description: {
                    en: 'Find hidden words in the grid!',
                    hi: 'ग्रिड में छुपे शब्दों को खोजें!'
                },
                icon: '🔍',
                category: 'educational',
                difficulty: 'medium',
                type: 'word-hunt'
            },
            {
                id: 'memory-master',
                title: {
                    en: 'Memory Master',
                    hi: 'स्मृति मास्टर'
                },
                description: {
                    en: 'Test your memory with fun challenges!',
                    hi: 'मजेदार चुनौतियों के साथ अपनी स्मृति का परीक्षण करें!'
                },
                icon: '🧠',
                category: 'educational',
                difficulty: 'easy',
                type: 'memory-master'
            }
        ];
    }

    renderGames() {
        const gamesContainer = document.querySelector('#gamesGrid');
        if (!gamesContainer) return;

        const games = this.initializeGames();
        const currentCategory = this.currentGameCategory || 'all';
        
        const filteredGames = currentCategory === 'all' 
            ? games 
            : games.filter(game => game.category === currentCategory);

        gamesContainer.innerHTML = '';
        
        filteredGames.forEach(game => {
            const gameCard = document.createElement('div');
            gameCard.className = `game-card ${game.category}`;
            gameCard.innerHTML = `
                <div class="text-center">
                    <div class="text-4xl mb-4">${game.icon}</div>
                    <h3 class="text-xl font-bold text-gray-800 mb-2">
                        ${game.title[this.currentLanguage]}
                    </h3>
                    <p class="text-gray-600 mb-4">
                        ${game.description[this.currentLanguage]}
                    </p>
                    <div class="flex justify-center gap-2 mb-4">
                        <span class="game-difficulty ${game.difficulty}">
                            ${game.difficulty === 'easy' ? (this.currentLanguage === 'en' ? 'Easy' : 'आसान') : 
                              game.difficulty === 'medium' ? (this.currentLanguage === 'en' ? 'Medium' : 'मध्यम') : 
                              (this.currentLanguage === 'en' ? 'Hard' : 'कठिन')}
                        </span>
                        <span class="badge badge-special">
                            ${game.category === 'math' ? (this.currentLanguage === 'en' ? 'Math' : 'गणित') :
                              game.category === 'memory' ? (this.currentLanguage === 'en' ? 'Memory' : 'स्मृति') :
                              game.category === 'puzzle' ? (this.currentLanguage === 'en' ? 'Puzzle' : 'पहेली') :
                              (this.currentLanguage === 'en' ? 'Science' : 'विज्ञान')}
                        </span>
                    </div>
                    <button class="btn-primary w-full" onclick="app.startGame('${game.id}')">
                        <i data-lucide="play" class="w-5 h-5"></i>
                        <span data-en="Play Game">खेल खेलें</span>
                    </button>
                </div>
            `;
            
            gamesContainer.appendChild(gameCard);
        });
        
        this.initializeIcons();
        this.updateAllText();
    }

    setupGameCategoryFilters() {
        const categoryButtons = document.querySelectorAll('.game-category-btn');
        categoryButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                categoryButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                button.classList.add('active');
                
                // Update current category and re-render games
                this.currentGameCategory = button.dataset.category;
                this.renderGames();
            });
        });
    }

    startGame(gameId) {
        const games = this.initializeGames();
        const game = games.find(g => g.id === gameId);
        if (!game) return;

        this.currentGame = game;
        
        // Show Hattori with game rules
        this.triggerHattoriReaction('game_rules');
        
        switch(game.type) {
            case 'snake':
                this.startSnakeGame();
                break;
            case 'tetris':
                this.startTetrisGame();
                break;
            case 'pacman':
                this.startPacmanGame();
                break;
            case 'shooter':
                this.startSpaceShooterGame();
                break;
            case 'racing':
                this.startRacingGame();
                break;
            case 'jumping':
                this.startJumpingGame();
                break;
            case 'match3':
                this.startMatch3Game();
                break;
            case 'bubble':
                this.startBubbleShooterGame();
                break;
            case 'breaker':
                this.startBlockBreakerGame();
                break;
            case 'math-racer':
                this.startMathRacerGame();
                break;
            case 'math-quest':
                this.startMathQuestGame();
                break;
            case 'word-builder':
                this.startWordBuilderGame();
                break;
            case 'word-hunt':
                this.startWordHuntGame();
                break;
            case 'memory-master':
                this.startMemoryMasterGame();
                break;
            default:
                console.log('Game type not implemented:', game.type);
        }
    }

    // Character Management
    initializeCharacters() {
        this.doraemonCharacter = document.getElementById('doraemonCharacter');
        this.hattoriCharacter = document.getElementById('hattoriCharacter');
        this.doraemonSpeech = document.getElementById('doraemonSpeech');
        this.hattoriSpeech = document.getElementById('hattoriSpeech');
        
        // Add character click events
        if (this.doraemonCharacter) {
            this.doraemonCharacter.addEventListener('click', () => {
                this.triggerDoraemonReaction('greeting');
            });
        }
        
        if (this.hattoriCharacter) {
            this.hattoriCharacter.addEventListener('click', () => {
                this.triggerHattoriReaction('greeting');
            });
        }
        
        // Show characters based on current screen
        this.updateCharacterVisibility();
    }

    updateCharacterVisibility() {
        if (!this.doraemonCharacter || !this.hattoriCharacter) return;
        
        // Hide all characters first
        this.doraemonCharacter.classList.add('hidden');
        this.hattoriCharacter.classList.add('hidden');
        
        // Show appropriate character based on screen
        switch(this.currentScreen) {
            case 'home':
                this.doraemonCharacter.classList.remove('hidden');
                this.showCharacterMessage('doraemon', 'welcome');
                break;
            case 'stories':
                this.doraemonCharacter.classList.remove('hidden');
                this.showCharacterMessage('doraemon', 'story_ready');
                break;
            case 'games':
                this.hattoriCharacter.classList.remove('hidden');
                this.showCharacterMessage('hattori', 'game_ready');
                break;
            case 'ar':
                this.doraemonCharacter.classList.remove('hidden');
                this.showCharacterMessage('doraemon', 'ar_ready');
                break;
            case 'progress':
                this.hattoriCharacter.classList.remove('hidden');
                this.showCharacterMessage('hattori', 'progress_check');
                break;
        }
    }

    showCharacterMessage(character, messageType) {
        const characterElement = character === 'doraemon' ? this.doraemonCharacter : this.hattoriCharacter;
        const speechElement = character === 'doraemon' ? this.doraemonSpeech : this.hattoriSpeech;
        
        if (!characterElement || !speechElement) return;
        
        const messages = this.getCharacterMessages(character, messageType);
        const message = messages[this.currentLanguage];
        
        speechElement.querySelector('span').textContent = message;
        speechElement.classList.add('show');
        
        // Add talking animation
        characterElement.classList.add('talking');
        
        // Hide message after 3 seconds
        setTimeout(() => {
            speechElement.classList.remove('show');
            characterElement.classList.remove('talking');
        }, 3000);
    }

    getCharacterMessages(character, messageType) {
        const messages = {
            doraemon: {
                welcome: {
                    en: "Hello! I'm Doraemon! Ready to tell you amazing stories!",
                    hi: "नमस्ते! मैं डोरेमॉन हूं! आपको अद्भुत कहानियां सुनाने के लिए तैयार!"
                },
                story_ready: {
                    en: "Choose a story and I'll tell it with my magical voice!",
                    hi: "एक कहानी चुनें और मैं इसे अपनी जादुई आवाज़ से सुनाऊंगा!"
                },
                ar_ready: {
                    en: "Let's start the AR adventure! I'll guide you through the story!",
                    hi: "आइए AR रोमांच शुरू करें! मैं आपको कहानी के माध्यम से मार्गदर्शन करूंगा!"
                },
                story_start: {
                    en: "Once upon a time... Let me tell you this wonderful story!",
                    hi: "एक समय की बात है... मैं आपको यह अद्भुत कहानी सुनाता हूं!"
                },
                story_end: {
                    en: "What a wonderful story! Did you enjoy it?",
                    hi: "क्या अद्भुत कहानी थी! क्या आपको यह पसंद आई?"
                }
            },
            hattori: {
                game_ready: {
                    en: "Hi! I'm Hattori! I'll guide you through fun games!",
                    hi: "नमस्ते! मैं हट्टोरी हूं! मैं आपको मजेदार खेलों के माध्यम से मार्गदर्शन करूंगा!"
                },
                progress_check: {
                    en: "Let's check your learning progress! You're doing great!",
                    hi: "आइए आपकी सीखने की प्रगति देखें! आप बहुत अच्छा कर रहे हैं!"
                },
                game_rules: {
                    en: "Here are the rules: Match the items correctly to win!",
                    hi: "यहां नियम हैं: जीतने के लिए वस्तुओं को सही तरीके से मिलाएं!"
                },
                correct_answer: {
                    en: "Excellent! You got it right! Keep it up!",
                    hi: "उत्कृष्ट! आपने सही जवाब दिया! इसी तरह जारी रखें!"
                },
                wrong_answer: {
                    en: "Don't worry! Try again! You can do it!",
                    hi: "चिंता न करें! फिर से कोशिश करें! आप कर सकते हैं!"
                },
                game_complete: {
                    en: "Congratulations! You completed the game! Well done!",
                    hi: "बधाई हो! आपने खेल पूरा किया! बहुत बढ़िया!"
                }
            }
        };
        
        return messages[character][messageType] || messages[character]['welcome'];
    }

    triggerDoraemonReaction(type) {
        if (!this.doraemonCharacter) return;
        
        this.doraemonCharacter.classList.add('celebrating');
        this.showCharacterMessage('doraemon', type);
        
        setTimeout(() => {
            this.doraemonCharacter.classList.remove('celebrating');
        }, 600);
    }

    triggerHattoriReaction(type) {
        if (!this.hattoriCharacter) return;
        
        this.hattoriCharacter.classList.add('celebrating');
        this.showCharacterMessage('hattori', type);
        
        setTimeout(() => {
            this.hattoriCharacter.classList.remove('celebrating');
        }, 600);
    }

    // Utility Functions
    initializeIcons() {
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    // Quiz System
    startQuiz(questions) {
        const quizContainer = document.createElement('div');
        quizContainer.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
        quizContainer.innerHTML = `
            <div class="quiz-container max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div class="text-center mb-6">
                    <h3 class="text-2xl font-bold text-purple-800 mb-2">
                        <span data-en="Quiz Time!">क्विज़ का समय!</span>
                    </h3>
                    <p class="text-gray-600">
                        <span data-en="Test your knowledge from the story!">कहानी से अपना ज्ञान परखें!</span>
                    </p>
                </div>
                <div id="quizContent"></div>
                <div class="flex justify-center gap-4 mt-6">
                    <button id="submitQuiz" class="btn-primary" disabled>
                        <i data-lucide="check" class="w-5 h-5"></i>
                        <span data-en="Submit">जमा करें</span>
                    </button>
                    <button id="closeQuiz" class="btn-outline">
                        <i data-lucide="x" class="w-5 h-5"></i>
                        <span data-en="Close">बंद करें</span>
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(quizContainer);
        this.initializeIcons();
        this.updateAllText();
        
        this.renderQuizQuestions(questions, quizContainer);
        this.setupQuizEventListeners(quizContainer, questions);
    }

    renderQuizQuestions(questions, container) {
        const quizContent = container.querySelector('#quizContent');
        let currentQuestion = 0;
        let userAnswers = [];
        
        const renderQuestion = () => {
            if (currentQuestion >= questions.length) {
                this.showQuizResults(userAnswers, questions, container);
                return;
            }
            
            const question = questions[currentQuestion];
            quizContent.innerHTML = `
                <div class="mb-6">
                    <div class="text-sm text-gray-500 mb-2">
                        <span data-en="Question">प्रश्न</span> ${currentQuestion + 1} <span data-en="of">का</span> ${questions.length}
                    </div>
                    <div class="quiz-question">
                        ${question.question[this.currentLanguage]}
                    </div>
                </div>
                <div class="quiz-options">
                    ${question.options.map((option, index) => `
                        <div class="quiz-option" data-option="${index}">
                            ${option[this.currentLanguage]}
                        </div>
                    `).join('')}
                </div>
            `;
            
            // Add click listeners to options
            quizContent.querySelectorAll('.quiz-option').forEach(option => {
                option.addEventListener('click', () => {
                    // Remove previous selection
                    quizContent.querySelectorAll('.quiz-option').forEach(opt => opt.classList.remove('selected'));
                    // Select current option
                    option.classList.add('selected');
                    userAnswers[currentQuestion] = parseInt(option.dataset.option);
                    
                    // Enable submit button
                    const submitBtn = container.querySelector('#submitQuiz');
                    submitBtn.disabled = false;
                });
            });
        };
        
        // Store the render function for the submit button
        container.renderNextQuestion = () => {
            currentQuestion++;
            renderQuestion();
        };
        
        renderQuestion();
    }

    setupQuizEventListeners(container, questions) {
        container.querySelector('#submitQuiz').addEventListener('click', () => {
            container.renderNextQuestion();
        });
        
        container.querySelector('#closeQuiz').addEventListener('click', () => {
            container.remove();
        });
    }

    showQuizResults(userAnswers, questions, container) {
        let correctAnswers = 0;
        questions.forEach((question, index) => {
            if (userAnswers[index] === question.correctAnswer) {
                correctAnswers++;
            }
        });
        
        const percentage = Math.round((correctAnswers / questions.length) * 100);
        const passed = percentage >= 70;
        
        container.querySelector('#quizContent').innerHTML = `
            <div class="text-center">
                <div class="text-6xl mb-4">${passed ? '🎉' : '😊'}</div>
                <h3 class="text-2xl font-bold ${passed ? 'text-green-600' : 'text-orange-600'} mb-4">
                    ${passed ? 
                        (this.currentLanguage === 'en' ? 'Great Job!' : 'बहुत बढ़िया!') :
                        (this.currentLanguage === 'en' ? 'Keep Learning!' : 'सीखते रहें!')
                    }
                </h3>
                <p class="text-lg text-gray-600 mb-4">
                    ${this.currentLanguage === 'en' ? 
                        `You got ${correctAnswers} out of ${questions.length} questions correct!` :
                        `आपने ${questions.length} में से ${correctAnswers} प्रश्न सही किए!`
                    }
                </p>
                <div class="progress-bar mb-4">
                    <div class="progress-fill" style="width: ${percentage}%"></div>
                </div>
                <p class="text-sm text-gray-500">
                    ${percentage}% ${this.currentLanguage === 'en' ? 'correct' : 'सही'}
                </p>
            </div>
        `;
        
        if (passed) {
            this.userProgress.quizzesPassed++;
            this.saveProgress();
            this.updateProgressDisplay();
        }
    }

    // Thinking Game System
    startThinkingGame(gameType) {
        const gameContainer = document.createElement('div');
        gameContainer.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
        
        switch(gameType) {
            case 'memory':
                this.createMemoryGame(gameContainer);
                break;
            case 'sequence':
                this.createSequenceGame(gameContainer);
                break;
            case 'pattern':
                this.createPatternGame(gameContainer);
                break;
            default:
                this.createMemoryGame(gameContainer);
        }
        
        document.body.appendChild(gameContainer);
        this.initializeIcons();
        this.updateAllText();
    }

    createMemoryGame(container) {
        // Get cards based on current story
        let cards, title, description;
        
        if (this.currentStory && this.currentStory.id === 'mahabharata') {
            cards = ['👑', '🏹', '⚔️', '🐎', '🛡️', '📜'];
            title = this.currentLanguage === 'en' ? 'Mahabharata Memory' : 'महाभारत मेमोरी';
            description = this.currentLanguage === 'en' ? 'Find matching pairs of Mahabharata elements!' : 'महाभारत के तत्वों के मिलान वाले जोड़े खोजें!';
        } else if (this.currentStory && this.currentStory.id === 'ramayana') {
            cards = ['🕉️', '👑', '🐒', '🏹', '🌺', '🦅'];
            title = this.currentLanguage === 'en' ? 'Ramayana Memory' : 'रामायण मेमोरी';
            description = this.currentLanguage === 'en' ? 'Find matching pairs of Ramayana elements!' : 'रामायण के तत्वों के मिलान वाले जोड़े खोजें!';
        } else {
            cards = ['💧', '☀️', '🌧️', '❄️', '🌊', '☁️'];
            title = this.currentLanguage === 'en' ? 'Water Cycle Memory' : 'जल चक्र मेमोरी';
            description = this.currentLanguage === 'en' ? 'Find matching pairs of water cycle elements!' : 'जल चक्र के तत्वों के मिलान वाले जोड़े खोजें!';
        }
        
        const gameCards = [...cards, ...cards].sort(() => Math.random() - 0.5);
        let flippedCards = [];
        let matchedPairs = 0;
        
        container.innerHTML = `
            <div class="game-container max-w-4xl w-full">
                <div class="text-center mb-6">
                    <h3 class="text-2xl font-bold text-purple-800 mb-2">${title}</h3>
                    <p class="text-gray-600">${description}</p>
                </div>
                <div class="game-board grid grid-cols-4 gap-4">
                    ${gameCards.map((card, index) => `
                        <div class="game-tile" data-card="${card}" data-index="${index}">
                            <div class="card-back">?</div>
                            <div class="card-front hidden">${card}</div>
                        </div>
                    `).join('')}
                </div>
                <div class="text-center mt-6">
                    <button id="closeGame" class="btn-outline">
                        <i data-lucide="x" class="w-5 h-5"></i>
                        <span data-en="Close">बंद करें</span>
                    </button>
                </div>
            </div>
        `;
        
        // Add game logic
        container.querySelectorAll('.game-tile').forEach(tile => {
            tile.addEventListener('click', () => {
                if (flippedCards.length >= 2 || tile.classList.contains('matched')) return;
                
                tile.classList.add('selected');
                tile.querySelector('.card-back').classList.add('hidden');
                tile.querySelector('.card-front').classList.remove('hidden');
                
                flippedCards.push(tile);
                
                if (flippedCards.length === 2) {
                    setTimeout(() => {
                        if (flippedCards[0].dataset.card === flippedCards[1].dataset.card) {
                            flippedCards.forEach(card => {
                                card.classList.add('matched');
                                card.classList.remove('selected');
                            });
                            matchedPairs++;
                            
                            if (matchedPairs === cards.length) {
                                this.showGameComplete(container, 'memory');
                            }
                        } else {
                            flippedCards.forEach(card => {
                                card.classList.remove('selected');
                                card.querySelector('.card-back').classList.remove('hidden');
                                card.querySelector('.card-front').classList.add('hidden');
                            });
                        }
                        flippedCards = [];
                    }, 1000);
                }
            });
        });
        
        container.querySelector('#closeGame').addEventListener('click', () => {
            container.remove();
        });
    }

    createSequenceGame(container) {
        // Get sequence based on current story
        let sequence, title, description;
        
        if (this.currentStory && this.currentStory.id === 'mahabharata') {
            sequence = ['👑', '⚔️', '🏹', '👑'];
            title = this.currentLanguage === 'en' ? 'Mahabharata Heroes' : 'महाभारत के नायक';
            description = this.currentLanguage === 'en' ? 'Arrange the Pandava brothers in order!' : 'पांडव भाइयों को क्रम में रखें!';
        } else {
            sequence = ['💧', '☁️', '🌧️', '🌊'];
            title = this.currentLanguage === 'en' ? 'Water Cycle Sequence' : 'जल चक्र अनुक्रम';
            description = this.currentLanguage === 'en' ? 'Put the water cycle in the correct order!' : 'जल चक्र को सही क्रम में रखें!';
        }
        
        const shuffled = [...sequence].sort(() => Math.random() - 0.5);
        
        container.innerHTML = `
            <div class="game-container max-w-2xl w-full">
                <div class="text-center mb-6">
                    <h3 class="text-2xl font-bold text-purple-800 mb-2">${title}</h3>
                    <p class="text-gray-600">${description}</p>
                </div>
                <div class="game-board grid grid-cols-2 gap-4 mb-6">
                    ${shuffled.map((item, index) => `
                        <div class="game-tile" data-item="${item}" data-original-index="${sequence.indexOf(item)}">
                            ${item}
                        </div>
                    `).join('')}
                </div>
                <div class="text-center">
                    <button id="checkSequence" class="btn-primary">
                        <i data-lucide="check" class="w-5 h-5"></i>
                        <span data-en="Check Order">क्रम जांचें</span>
                    </button>
                    <button id="closeGame" class="btn-outline ml-4">
                        <i data-lucide="x" class="w-5 h-5"></i>
                        <span data-en="Close">बंद करें</span>
                    </button>
                </div>
            </div>
        `;
        
        container.querySelector('#checkSequence').addEventListener('click', () => {
            const tiles = Array.from(container.querySelectorAll('.game-tile'));
            const isCorrect = tiles.every((tile, index) => 
                parseInt(tile.dataset.originalIndex) === index
            );
            
            if (isCorrect) {
                this.showGameComplete(container, 'sequence');
            } else {
                alert(this.currentLanguage === 'en' ? 'Try again!' : 'फिर से कोशिश करें!');
            }
        });
        
        container.querySelector('#closeGame').addEventListener('click', () => {
            container.remove();
        });
    }

    createPatternGame(container) {
        // Get pattern based on current story
        let patterns, options, correctAnswer, title, description;
        
        if (this.currentStory && this.currentStory.id === 'ramayana') {
            patterns = ['🕉️', '👑', '🕉️', '👑', '🕉️', '?'];
            options = ['🕉️', '👑', '🏹', '🐒'];
            correctAnswer = '👑';
            title = this.currentLanguage === 'en' ? 'Ramayana Pattern' : 'रामायण पैटर्न';
            description = this.currentLanguage === 'en' ? 'Complete the pattern of Rama and Sita!' : 'राम और सीता के पैटर्न को पूरा करें!';
        } else {
            patterns = ['💧', '☀️', '💧', '☀️', '💧', '?'];
            options = ['💧', '☀️', '🌧️', '❄️'];
            correctAnswer = '☀️';
            title = this.currentLanguage === 'en' ? 'Water Pattern' : 'पानी का पैटर्न';
            description = this.currentLanguage === 'en' ? 'What comes next in the pattern?' : 'पैटर्न में आगे क्या आता है?';
        }
        
        container.innerHTML = `
            <div class="game-container max-w-2xl w-full">
                <div class="text-center mb-6">
                    <h3 class="text-2xl font-bold text-purple-800 mb-2">${title}</h3>
                    <p class="text-gray-600">${description}</p>
                </div>
                <div class="text-center mb-6">
                    <div class="text-4xl space-x-2">
                        ${patterns.map(item => `<span class="inline-block">${item}</span>`).join('')}
                    </div>
                </div>
                <div class="game-board grid grid-cols-2 gap-4 mb-6">
                    ${options.map((option, index) => `
                        <div class="game-tile" data-answer="${option}">
                            ${option}
                        </div>
                    `).join('')}
                </div>
                <div class="text-center">
                    <button id="closeGame" class="btn-outline">
                        <i data-lucide="x" class="w-5 h-5"></i>
                        <span data-en="Close">बंद करें</span>
                    </button>
                </div>
            </div>
        `;
        
        container.querySelectorAll('.game-tile').forEach(tile => {
            tile.addEventListener('click', () => {
                const answer = tile.dataset.answer;
                if (answer === correctAnswer) {
                    this.showGameComplete(container, 'pattern');
                } else {
                    tile.classList.add('incorrect');
                    setTimeout(() => tile.classList.remove('incorrect'), 1000);
                }
            });
        });
        
        container.querySelector('#closeGame').addEventListener('click', () => {
            container.remove();
        });
    }

    showGameComplete(container, gameType) {
        container.querySelector('.game-container').innerHTML = `
            <div class="text-center">
                <div class="text-6xl mb-4">🎉</div>
                <h3 class="text-2xl font-bold text-green-600 mb-4">
                    <span data-en="Excellent Work!">उत्कृष्ट काम!</span>
                </h3>
                <p class="text-lg text-gray-600 mb-6">
                    <span data-en="You completed the thinking game!">आपने सोचने वाला खेल पूरा किया!</span>
                </p>
                <button id="closeGame" class="btn-primary">
                    <i data-lucide="check" class="w-5 h-5"></i>
                    <span data-en="Continue">जारी रखें</span>
                </button>
            </div>
        `;
        
        container.querySelector('#closeGame').addEventListener('click', () => {
            container.remove();
            // Complete the story
            if (this.currentStory) {
                this.completeStory(this.currentStory.id);
            }
        });
    }

    // Individual Game Implementations
    startNumberMatchingGame() {
        const gameContainer = document.createElement('div');
        gameContainer.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
        
        const numbers = [1, 2, 3, 4, 5];
        const quantities = ['🍎', '🍎🍎', '🍎🍎🍎', '🍎🍎🍎🍎', '🍎🍎🍎🍎🍎'];
        const shuffledQuantities = [...quantities].sort(() => Math.random() - 0.5);
        
        gameContainer.innerHTML = `
            <div class="game-container max-w-4xl w-full">
                <div class="text-center mb-6">
                    <h3 class="text-2xl font-bold text-purple-800 mb-2">
                        <span data-en="Number Matching Game">संख्या मिलान खेल</span>
                    </h3>
                    <p class="text-gray-600">
                        <span data-en="Match the numbers with the correct number of apples!">संख्याओं को सेबों की सही संख्या से मिलाएं!</span>
                    </p>
                </div>
                
                <div class="grid grid-cols-2 gap-8">
                    <div>
                        <h4 class="text-lg font-semibold mb-4 text-center">
                            <span data-en="Numbers">संख्याएं</span>
                        </h4>
                        <div class="number-grid">
                            ${numbers.map(num => `
                                <div class="number-tile" data-number="${num}">${num}</div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div>
                        <h4 class="text-lg font-semibold mb-4 text-center">
                            <span data-en="Quantities">मात्राएं</span>
                        </h4>
                        <div class="number-grid">
                            ${shuffledQuantities.map((qty, index) => `
                                <div class="number-tile" data-quantity="${index + 1}">${qty}</div>
                            `).join('')}
                        </div>
                    </div>
                </div>
                
                <div class="text-center mt-6">
                    <div class="game-score" id="gameScore">
                        <span data-en="Score: 0">स्कोर: 0</span>
                    </div>
                    <button id="closeGame" class="btn-outline">
                        <i data-lucide="x" class="w-5 h-5"></i>
                        <span data-en="Close">बंद करें</span>
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(gameContainer);
        this.initializeIcons();
        this.updateAllText();
        
        let score = 0;
        let selectedNumber = null;
        let selectedQuantity = null;
        
        const numberTiles = gameContainer.querySelectorAll('[data-number]');
        const quantityTiles = gameContainer.querySelectorAll('[data-quantity]');
        const scoreElement = gameContainer.querySelector('#gameScore');
        
        numberTiles.forEach(tile => {
            tile.addEventListener('click', () => {
                if (tile.classList.contains('correct')) return;
                
                // Clear previous selections
                numberTiles.forEach(t => t.classList.remove('selected'));
                quantityTiles.forEach(t => t.classList.remove('selected'));
                
                tile.classList.add('selected');
                selectedNumber = parseInt(tile.dataset.number);
                selectedQuantity = null;
            });
        });
        
        quantityTiles.forEach(tile => {
            tile.addEventListener('click', () => {
                if (tile.classList.contains('correct')) return;
                
                tile.classList.add('selected');
                selectedQuantity = parseInt(tile.dataset.quantity);
                
                if (selectedNumber && selectedQuantity) {
                    if (selectedNumber === selectedQuantity) {
                        // Correct match
                        numberTiles.forEach(t => {
                            if (parseInt(t.dataset.number) === selectedNumber) {
                                t.classList.add('correct');
                            }
                        });
                        quantityTiles.forEach(t => {
                            if (parseInt(t.dataset.quantity) === selectedQuantity) {
                                t.classList.add('correct');
                            }
                        });
                        score += 10;
                        scoreElement.innerHTML = this.currentLanguage === 'en' ? `Score: ${score}` : `स्कोर: ${score}`;
                        
                        // Check if all matched
                        if (score === 50) {
                            setTimeout(() => {
                                this.showGameComplete(gameContainer, 'number-matching');
                            }, 1000);
                        }
                    } else {
                        // Wrong match
                        setTimeout(() => {
                            numberTiles.forEach(t => t.classList.remove('selected'));
                            quantityTiles.forEach(t => t.classList.remove('selected'));
                        }, 1000);
                    }
                    selectedNumber = null;
                    selectedQuantity = null;
                }
            });
        });
        
        gameContainer.querySelector('#closeGame').addEventListener('click', () => {
            gameContainer.remove();
        });
    }

    startAdditionGame() {
        const gameContainer = document.createElement('div');
        gameContainer.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
        
        let currentProblem = this.generateAdditionProblem();
        let score = 0;
        
        gameContainer.innerHTML = `
            <div class="game-container max-w-2xl w-full">
                <div class="text-center mb-6">
                    <h3 class="text-2xl font-bold text-purple-800 mb-2">
                        <span data-en="Addition Practice">जोड़ का अभ्यास</span>
                    </h3>
                    <p class="text-gray-600">
                        <span data-en="Solve the addition problems!">जोड़ की समस्याओं को हल करें!</span>
                    </p>
                </div>
                
                <div class="text-center mb-8">
                    <div class="text-4xl font-bold text-purple-600 mb-4" id="problemDisplay">
                        ${currentProblem.num1} + ${currentProblem.num2} = ?
                    </div>
                    <div class="text-2xl" id="visualDisplay">
                        ${'🍎'.repeat(currentProblem.num1)} + ${'🍎'.repeat(currentProblem.num2)}
                    </div>
                </div>
                
                <div class="number-grid">
                    ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map(num => `
                        <div class="number-tile" data-answer="${num}">${num}</div>
                    `).join('')}
                </div>
                
                <div class="text-center mt-6">
                    <div class="game-score" id="gameScore">
                        <span data-en="Score: 0">स्कोर: 0</span>
                    </div>
                    <button id="closeGame" class="btn-outline">
                        <i data-lucide="x" class="w-5 h-5"></i>
                        <span data-en="Close">बंद करें</span>
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(gameContainer);
        this.initializeIcons();
        this.updateAllText();
        
        const answerTiles = gameContainer.querySelectorAll('[data-answer]');
        const scoreElement = gameContainer.querySelector('#gameScore');
        
        answerTiles.forEach(tile => {
            tile.addEventListener('click', () => {
                const answer = parseInt(tile.dataset.answer);
                if (answer === currentProblem.answer) {
                    tile.classList.add('correct');
                    score += 10;
                    scoreElement.innerHTML = this.currentLanguage === 'en' ? `Score: ${score}` : `स्कोर: ${score}`;
                    
                    setTimeout(() => {
                        // Generate new problem
                        currentProblem = this.generateAdditionProblem();
                        gameContainer.querySelector('#problemDisplay').textContent = 
                            `${currentProblem.num1} + ${currentProblem.num2} = ?`;
                        gameContainer.querySelector('#visualDisplay').innerHTML = 
                            `${'🍎'.repeat(currentProblem.num1)} + ${'🍎'.repeat(currentProblem.num2)}`;
                        
                        // Reset tiles
                        answerTiles.forEach(t => {
                            t.classList.remove('correct', 'incorrect');
                        });
                    }, 1500);
                } else {
                    tile.classList.add('incorrect');
                    setTimeout(() => tile.classList.remove('incorrect'), 1000);
                }
            });
        });
        
        gameContainer.querySelector('#closeGame').addEventListener('click', () => {
            gameContainer.remove();
        });
    }

    generateAdditionProblem() {
        const num1 = Math.floor(Math.random() * 8) + 1;
        const num2 = Math.floor(Math.random() * 8) + 1;
        return {
            num1,
            num2,
            answer: num1 + num2
        };
    }

    startCountingGame() {
        const gameContainer = document.createElement('div');
        gameContainer.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
        
        const objects = ['🐱', '🐶', '🐰', '🐸', '🐯', '🦁', '🐼', '🐨'];
        const count = Math.floor(Math.random() * 8) + 1;
        const shuffledObjects = objects.slice(0, count).sort(() => Math.random() - 0.5);
        
        gameContainer.innerHTML = `
            <div class="game-container max-w-2xl w-full">
                <div class="text-center mb-6">
                    <h3 class="text-2xl font-bold text-purple-800 mb-2">
                        <span data-en="Counting Adventure">गिनती का रोमांच</span>
                    </h3>
                    <p class="text-gray-600">
                        <span data-en="Count the animals and select the correct number!">जानवरों को गिनें और सही संख्या चुनें!</span>
                    </p>
                </div>
                
                <div class="text-center mb-8">
                    <div class="text-4xl mb-4" id="animalsDisplay">
                        ${shuffledObjects.join(' ')}
                    </div>
                    <p class="text-lg text-gray-600">
                        <span data-en="How many animals do you see?">आपको कितने जानवर दिख रहे हैं?</span>
                    </p>
                </div>
                
                <div class="number-grid">
                    ${[1, 2, 3, 4, 5, 6, 7, 8].map(num => `
                        <div class="number-tile" data-answer="${num}">${num}</div>
                    `).join('')}
                </div>
                
                <div class="text-center mt-6">
                    <div class="game-score" id="gameScore">
                        <span data-en="Score: 0">स्कोर: 0</span>
                    </div>
                    <button id="closeGame" class="btn-outline">
                        <i data-lucide="x" class="w-5 h-5"></i>
                        <span data-en="Close">बंद करें</span>
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(gameContainer);
        this.initializeIcons();
        this.updateAllText();
        
        const answerTiles = gameContainer.querySelectorAll('[data-answer]');
        const scoreElement = gameContainer.querySelector('#gameScore');
        let score = 0;
        
        answerTiles.forEach(tile => {
            tile.addEventListener('click', () => {
                const answer = parseInt(tile.dataset.answer);
                if (answer === count) {
                    tile.classList.add('correct');
                    score += 10;
                    scoreElement.innerHTML = this.currentLanguage === 'en' ? `Score: ${score}` : `स्कोर: ${score}`;
                    
                    setTimeout(() => {
                        // Generate new counting problem
                        const newCount = Math.floor(Math.random() * 8) + 1;
                        const newObjects = objects.slice(0, newCount).sort(() => Math.random() - 0.5);
                        gameContainer.querySelector('#animalsDisplay').textContent = newObjects.join(' ');
                        
                        // Reset tiles
                        answerTiles.forEach(t => {
                            t.classList.remove('correct', 'incorrect');
                        });
                    }, 1500);
                } else {
                    tile.classList.add('incorrect');
                    setTimeout(() => tile.classList.remove('incorrect'), 1000);
                }
            });
        });
        
        gameContainer.querySelector('#closeGame').addEventListener('click', () => {
            gameContainer.remove();
        });
    }

    startMemoryGame(gameId) {
        let cards, title, description;
        
        if (gameId === 'animal-memory') {
            cards = ['🐱', '🐶', '🐰', '🐸', '🐯', '🦁'];
            title = this.currentLanguage === 'en' ? 'Animal Memory' : 'जानवर स्मृति';
            description = this.currentLanguage === 'en' ? 'Find matching pairs of animals!' : 'जानवरों के मिलान वाले जोड़े खोजें!';
        } else if (gameId === 'color-memory') {
            cards = ['🔴', '🔵', '🟢', '🟡', '🟠', '🟣'];
            title = this.currentLanguage === 'en' ? 'Color Memory' : 'रंग स्मृति';
            description = this.currentLanguage === 'en' ? 'Find matching pairs of colors!' : 'रंगों के मिलान वाले जोड़े खोजें!';
        } else {
            cards = ['🔷', '🔶', '🔸', '🔹', '🔺', '🔻'];
            title = this.currentLanguage === 'en' ? 'Shape Memory' : 'आकार स्मृति';
            description = this.currentLanguage === 'en' ? 'Find matching pairs of shapes!' : 'आकारों के मिलान वाले जोड़े खोजें!';
        }
        
        this.createMemoryGameForLibrary(cards, title, description);
    }

    createMemoryGameForLibrary(cards, title, description) {
        const gameContainer = document.createElement('div');
        gameContainer.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
        
        const gameCards = [...cards, ...cards].sort(() => Math.random() - 0.5);
        let flippedCards = [];
        let matchedPairs = 0;
        let score = 0;
        
        gameContainer.innerHTML = `
            <div class="game-container max-w-4xl w-full">
                <div class="text-center mb-6">
                    <h3 class="text-2xl font-bold text-purple-800 mb-2">${title}</h3>
                    <p class="text-gray-600">${description}</p>
                </div>
                
                <div class="game-board grid grid-cols-4 gap-4">
                    ${gameCards.map((card, index) => `
                        <div class="game-tile" data-card="${card}" data-index="${index}">
                            <div class="card-back">?</div>
                            <div class="card-front hidden">${card}</div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="text-center mt-6">
                    <div class="game-score" id="gameScore">
                        <span data-en="Score: 0">स्कोर: 0</span>
                    </div>
                    <button id="closeGame" class="btn-outline">
                        <i data-lucide="x" class="w-5 h-5"></i>
                        <span data-en="Close">बंद करें</span>
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(gameContainer);
        this.initializeIcons();
        this.updateAllText();
        
        const scoreElement = gameContainer.querySelector('#gameScore');
        
        // Add game logic
        gameContainer.querySelectorAll('.game-tile').forEach(tile => {
            tile.addEventListener('click', () => {
                if (flippedCards.length >= 2 || tile.classList.contains('matched')) return;
                
                tile.classList.add('selected');
                tile.querySelector('.card-back').classList.add('hidden');
                tile.querySelector('.card-front').classList.remove('hidden');
                
                flippedCards.push(tile);
                
                if (flippedCards.length === 2) {
                    setTimeout(() => {
                        if (flippedCards[0].dataset.card === flippedCards[1].dataset.card) {
                            flippedCards.forEach(card => {
                                card.classList.add('matched');
                                card.classList.remove('selected');
                            });
                            matchedPairs++;
                            score += 10;
                            scoreElement.innerHTML = this.currentLanguage === 'en' ? `Score: ${score}` : `स्कोर: ${score}`;
                            
                            if (matchedPairs === cards.length) {
                                this.showGameComplete(gameContainer, 'memory');
                            }
                        } else {
                            flippedCards.forEach(card => {
                                card.classList.remove('selected');
                                card.querySelector('.card-back').classList.remove('hidden');
                                card.querySelector('.card-front').classList.add('hidden');
                            });
                        }
                        flippedCards = [];
                    }, 1000);
                }
            });
        });
        
        gameContainer.querySelector('#closeGame').addEventListener('click', () => {
            gameContainer.remove();
        });
    }

    showGameComplete(container, gameType) {
        container.querySelector('.game-container').innerHTML = `
            <div class="text-center">
                <div class="text-6xl mb-4">🎉</div>
                <h3 class="text-2xl font-bold text-green-600 mb-4">
                    <span data-en="Excellent Work!">उत्कृष्ट काम!</span>
                </h3>
                <p class="text-lg text-gray-600 mb-6">
                    <span data-en="You completed the game!">आपने खेल पूरा किया!</span>
                </p>
                <button id="closeGame" class="btn-primary">
                    <i data-lucide="check" class="w-5 h-5"></i>
                    <span data-en="Continue">जारी रखें</span>
                </button>
            </div>
        `;
        
        container.querySelector('#closeGame').addEventListener('click', () => {
            container.remove();
        });
        
        this.initializeIcons();
        this.updateAllText();
    }

    // Placeholder methods for other games
    startWordPuzzleGame() {
        alert(this.currentLanguage === 'en' ? 'Word Puzzle coming soon!' : 'शब्द पहेली जल्द आ रही है!');
    }

    startPatternPuzzleGame() {
        alert(this.currentLanguage === 'en' ? 'Pattern Puzzle coming soon!' : 'पैटर्न पहेली जल्द आ रही है!');
    }

    startLogicPuzzleGame() {
        alert(this.currentLanguage === 'en' ? 'Logic Puzzle coming soon!' : 'तर्क पहेली जल्द आ रही है!');
    }

    startPlanetExplorerGame() {
        alert(this.currentLanguage === 'en' ? 'Planet Explorer coming soon!' : 'ग्रह अन्वेषक जल्द आ रहा है!');
    }

    startClassificationGame(gameId) {
        alert(this.currentLanguage === 'en' ? 'Classification Game coming soon!' : 'वर्गीकरण खेल जल्द आ रहा है!');
    }

    // Snake Game Implementation
    startSnakeGame() {
        const gameContainer = document.createElement('div');
        gameContainer.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
        
        gameContainer.innerHTML = `
            <div class="game-container max-w-2xl w-full">
                <div class="text-center mb-4">
                    <h3 class="text-2xl font-bold text-green-600 mb-2">
                        <span data-en="Snake Adventure">स्नेक रोमांच</span>
                    </h3>
                    <div class="flex justify-between items-center mb-4">
                        <div class="game-score text-lg font-semibold">
                            <span data-en="Score: 0">स्कोर: 0</span>
                        </div>
                        <div class="game-timer text-lg font-semibold">
                            <span data-en="High Score: 0">उच्च स्कोर: 0</span>
                        </div>
                    </div>
                </div>
                
                <div class="bg-black rounded-lg p-4 mb-4">
                    <canvas id="snakeCanvas" width="400" height="400" class="border border-gray-600 mx-auto block"></canvas>
                </div>
                
                <div class="text-center">
                    <div class="mb-4">
                        <span data-en="Use Arrow Keys to Control">नियंत्रण के लिए तीर कुंजियों का उपयोग करें</span>
                    </div>
                    <button id="startSnakeGame" class="btn-primary mr-2">
                        <span data-en="Start Game">खेल शुरू करें</span>
                    </button>
                    <button id="pauseSnakeGame" class="btn-secondary mr-2" disabled>
                        <span data-en="Pause">रोकें</span>
                    </button>
                    <button id="closeSnakeGame" class="btn-outline">
                        <i data-lucide="x" class="w-5 h-5"></i>
                        <span data-en="Close">बंद करें</span>
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(gameContainer);
        this.initializeIcons();
        this.updateAllText();
        
        const canvas = gameContainer.querySelector('#snakeCanvas');
        const ctx = canvas.getContext('2d');
        const scoreElement = gameContainer.querySelector('.game-score');
        const highScoreElement = gameContainer.querySelector('.game-timer');
        
        let gameState = {
            snake: [{x: 200, y: 200}],
            direction: {x: 0, y: 0},
            food: {x: 0, y: 0},
            score: 0,
            highScore: parseInt(localStorage.getItem('snakeHighScore') || '0'),
            gameRunning: false,
            gameLoop: null
        };
        
        // Initialize food position
        this.generateFood(canvas, gameState);
        
        // Game controls
        const startBtn = gameContainer.querySelector('#startSnakeGame');
        const pauseBtn = gameContainer.querySelector('#pauseSnakeGame');
        const closeBtn = gameContainer.querySelector('#closeSnakeGame');
        
        startBtn.addEventListener('click', () => {
            if (!gameState.gameRunning) {
                this.startSnakeLoop(canvas, ctx, gameState, scoreElement, highScoreElement);
                startBtn.disabled = true;
                pauseBtn.disabled = false;
            }
        });
        
        pauseBtn.addEventListener('click', () => {
            if (gameState.gameRunning) {
                clearInterval(gameState.gameLoop);
                gameState.gameRunning = false;
                startBtn.disabled = false;
                pauseBtn.disabled = true;
            }
        });
        
        closeBtn.addEventListener('click', () => {
            if (gameState.gameLoop) {
                clearInterval(gameState.gameLoop);
            }
            gameContainer.remove();
        });
        
        // Keyboard controls
        document.addEventListener('keydown', (e) => {
            if (!gameState.gameRunning) return;
            
            switch(e.key) {
                case 'ArrowUp':
                    if (gameState.direction.y === 0) {
                        gameState.direction = {x: 0, y: -20};
                    }
                    break;
                case 'ArrowDown':
                    if (gameState.direction.y === 0) {
                        gameState.direction = {x: 0, y: 20};
                    }
                    break;
                case 'ArrowLeft':
                    if (gameState.direction.x === 0) {
                        gameState.direction = {x: -20, y: 0};
                    }
                    break;
                case 'ArrowRight':
                    if (gameState.direction.x === 0) {
                        gameState.direction = {x: 20, y: 0};
                    }
                    break;
            }
        });
        
        // Initial draw
        this.drawSnakeGame(canvas, ctx, gameState);
    }

    startSnakeLoop(canvas, ctx, gameState, scoreElement, highScoreElement) {
        gameState.gameRunning = true;
        gameState.direction = {x: 20, y: 0}; // Start moving right
        
        gameState.gameLoop = setInterval(() => {
            this.updateSnakeGame(canvas, ctx, gameState, scoreElement, highScoreElement);
        }, 150);
    }

    updateSnakeGame(canvas, ctx, gameState, scoreElement, highScoreElement) {
        // Move snake
        const head = {x: gameState.snake[0].x + gameState.direction.x, y: gameState.snake[0].y + gameState.direction.y};
        
        // Check wall collision
        if (head.x < 0 || head.x >= canvas.width || head.y < 0 || head.y >= canvas.height) {
            this.gameOver(canvas, ctx, gameState, scoreElement, highScoreElement);
            return;
        }
        
        // Check self collision
        if (gameState.snake.some(segment => segment.x === head.x && segment.y === head.y)) {
            this.gameOver(canvas, ctx, gameState, scoreElement, highScoreElement);
            return;
        }
        
        gameState.snake.unshift(head);
        
        // Check food collision
        if (head.x === gameState.food.x && head.y === gameState.food.y) {
            gameState.score += 10;
            scoreElement.innerHTML = this.currentLanguage === 'en' ? `Score: ${gameState.score}` : `स्कोर: ${gameState.score}`;
            this.generateFood(canvas, gameState);
            this.triggerHattoriReaction('correct_answer');
        } else {
            gameState.snake.pop();
        }
        
        this.drawSnakeGame(canvas, ctx, gameState);
    }

    drawSnakeGame(canvas, ctx, gameState) {
        // Clear canvas
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw snake
        ctx.fillStyle = '#0f0';
        gameState.snake.forEach(segment => {
            ctx.fillRect(segment.x, segment.y, 18, 18);
        });
        
        // Draw food
        ctx.fillStyle = '#f00';
        ctx.fillRect(gameState.food.x, gameState.food.y, 18, 18);
    }

    generateFood(canvas, gameState) {
        const gridSize = 20;
        const maxX = Math.floor(canvas.width / gridSize) - 1;
        const maxY = Math.floor(canvas.height / gridSize) - 1;
        
        do {
            gameState.food.x = Math.floor(Math.random() * maxX) * gridSize;
            gameState.food.y = Math.floor(Math.random() * maxY) * gridSize;
        } while (gameState.snake.some(segment => segment.x === gameState.food.x && segment.y === gameState.food.y));
    }

    gameOver(canvas, ctx, gameState, scoreElement, highScoreElement) {
        clearInterval(gameState.gameLoop);
        gameState.gameRunning = false;
        
        if (gameState.score > gameState.highScore) {
            gameState.highScore = gameState.score;
            localStorage.setItem('snakeHighScore', gameState.highScore.toString());
            highScoreElement.innerHTML = this.currentLanguage === 'en' ? `High Score: ${gameState.highScore}` : `उच्च स्कोर: ${gameState.highScore}`;
        }
        
        // Show game over message
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#fff';
        ctx.font = '24px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(this.currentLanguage === 'en' ? 'Game Over!' : 'खेल समाप्त!', canvas.width/2, canvas.height/2 - 20);
        ctx.fillText(this.currentLanguage === 'en' ? `Score: ${gameState.score}` : `स्कोर: ${gameState.score}`, canvas.width/2, canvas.height/2 + 20);
        
        this.triggerHattoriReaction('game_complete');
    }

    // Tetris Game Implementation
    startTetrisGame() {
        const gameContainer = document.createElement('div');
        gameContainer.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
        
        gameContainer.innerHTML = `
            <div class="game-container max-w-2xl w-full">
                <div class="text-center mb-4">
                    <h3 class="text-2xl font-bold text-purple-600 mb-2">
                        <span data-en="Block Puzzle">ब्लॉक पहेली</span>
                    </h3>
                    <div class="flex justify-between items-center mb-4">
                        <div class="game-score text-lg font-semibold">
                            <span data-en="Score: 0">स्कोर: 0</span>
                        </div>
                        <div class="game-timer text-lg font-semibold">
                            <span data-en="Lines: 0">लाइनें: 0</span>
                        </div>
                    </div>
                </div>
                
                <div class="bg-black rounded-lg p-4 mb-4">
                    <canvas id="tetrisCanvas" width="300" height="600" class="border border-gray-600 mx-auto block"></canvas>
                </div>
                
                <div class="text-center">
                    <div class="mb-4">
                        <span data-en="Use Arrow Keys and Space">तीर कुंजियों और स्पेस का उपयोग करें</span>
                    </div>
                    <button id="startTetrisGame" class="btn-primary mr-2">
                        <span data-en="Start Game">खेल शुरू करें</span>
                    </button>
                    <button id="pauseTetrisGame" class="btn-secondary mr-2" disabled>
                        <span data-en="Pause">रोकें</span>
                    </button>
                    <button id="closeTetrisGame" class="btn-outline">
                        <i data-lucide="x" class="w-5 h-5"></i>
                        <span data-en="Close">बंद करें</span>
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(gameContainer);
        this.initializeIcons();
        this.updateAllText();
        
        // Tetris game logic would go here
        // For now, show a placeholder
        setTimeout(() => {
            alert(this.currentLanguage === 'en' ? 'Tetris game coming soon!' : 'टेट्रिस खेल जल्द आ रहा है!');
            gameContainer.remove();
        }, 1000);
    }

    // Placeholder implementations for other games
    startPacmanGame() {
        alert(this.currentLanguage === 'en' ? 'Pac-Man game coming soon!' : 'पैक-मैन खेल जल्द आ रहा है!');
    }

    startSpaceShooterGame() {
        const gameContainer = document.createElement('div');
        gameContainer.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
        
        gameContainer.innerHTML = `
            <div class="game-container max-w-2xl w-full">
                <div class="text-center mb-4">
                    <h3 class="text-2xl font-bold text-blue-600 mb-2">
                        <span data-en="Space Shooter">अंतरिक्ष शूटर</span>
                    </h3>
                    <div class="flex justify-between items-center mb-4">
                        <div class="game-score text-lg font-semibold">
                            <span data-en="Score: 0">स्कोर: 0</span>
                        </div>
                        <div class="game-timer text-lg font-semibold">
                            <span data-en="Lives: 3">जीवन: 3</span>
                        </div>
                    </div>
                </div>
                
                <div class="bg-black rounded-lg p-4 mb-4">
                    <canvas id="shooterCanvas" width="400" height="500" class="border border-gray-600 mx-auto block"></canvas>
                </div>
                
                <div class="text-center">
                    <div class="mb-4">
                        <span data-en="Use Arrow Keys to Move, Space to Shoot">हिलने के लिए तीर कुंजियां, शूट करने के लिए स्पेस</span>
                    </div>
                    <button id="startShooterGame" class="btn-primary mr-2">
                        <span data-en="Start Game">खेल शुरू करें</span>
                    </button>
                    <button id="pauseShooterGame" class="btn-secondary mr-2" disabled>
                        <span data-en="Pause">रोकें</span>
                    </button>
                    <button id="closeShooterGame" class="btn-outline">
                        <i data-lucide="x" class="w-5 h-5"></i>
                        <span data-en="Close">बंद करें</span>
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(gameContainer);
        this.initializeIcons();
        this.updateAllText();
        
        const canvas = gameContainer.querySelector('#shooterCanvas');
        const ctx = canvas.getContext('2d');
        const scoreElement = gameContainer.querySelector('.game-score');
        const livesElement = gameContainer.querySelector('.game-timer');
        
        let gameState = {
            player: {x: 200, y: 450, width: 40, height: 30},
            bullets: [],
            enemies: [],
            score: 0,
            lives: 3,
            gameRunning: false,
            gameLoop: null,
            lastEnemySpawn: 0,
            keys: {}
        };
        
        // Game controls
        const startBtn = gameContainer.querySelector('#startShooterGame');
        const pauseBtn = gameContainer.querySelector('#pauseShooterGame');
        const closeBtn = gameContainer.querySelector('#closeShooterGame');
        
        startBtn.addEventListener('click', () => {
            if (!gameState.gameRunning) {
                this.startShooterLoop(canvas, ctx, gameState, scoreElement, livesElement);
                startBtn.disabled = true;
                pauseBtn.disabled = false;
            }
        });
        
        pauseBtn.addEventListener('click', () => {
            if (gameState.gameRunning) {
                clearInterval(gameState.gameLoop);
                gameState.gameRunning = false;
                startBtn.disabled = false;
                pauseBtn.disabled = true;
            }
        });
        
        closeBtn.addEventListener('click', () => {
            if (gameState.gameLoop) {
                clearInterval(gameState.gameLoop);
            }
            gameContainer.remove();
        });
        
        // Keyboard controls
        document.addEventListener('keydown', (e) => {
            if (!gameState.gameRunning) return;
            gameState.keys[e.key] = true;
            
            if (e.key === ' ') {
                e.preventDefault();
                this.shootBullet(gameState);
            }
        });
        
        document.addEventListener('keyup', (e) => {
            gameState.keys[e.key] = false;
        });
        
        // Initial draw
        this.drawShooterGame(canvas, ctx, gameState);
    }

    startShooterLoop(canvas, ctx, gameState, scoreElement, livesElement) {
        gameState.gameRunning = true;
        
        gameState.gameLoop = setInterval(() => {
            this.updateShooterGame(canvas, ctx, gameState, scoreElement, livesElement);
        }, 50);
    }

    updateShooterGame(canvas, ctx, gameState, scoreElement, livesElement) {
        // Move player
        if (gameState.keys['ArrowLeft'] && gameState.player.x > 0) {
            gameState.player.x -= 5;
        }
        if (gameState.keys['ArrowRight'] && gameState.player.x < canvas.width - gameState.player.width) {
            gameState.player.x += 5;
        }
        if (gameState.keys['ArrowUp'] && gameState.player.y > 0) {
            gameState.player.y -= 5;
        }
        if (gameState.keys['ArrowDown'] && gameState.player.y < canvas.height - gameState.player.height) {
            gameState.player.y += 5;
        }
        
        // Move bullets
        gameState.bullets = gameState.bullets.filter(bullet => {
            bullet.y -= 8;
            return bullet.y > 0;
        });
        
        // Spawn enemies
        if (Date.now() - gameState.lastEnemySpawn > 1000) {
            this.spawnEnemy(canvas, gameState);
            gameState.lastEnemySpawn = Date.now();
        }
        
        // Move enemies
        gameState.enemies = gameState.enemies.filter(enemy => {
            enemy.y += 2;
            return enemy.y < canvas.height;
        });
        
        // Check bullet-enemy collisions
        gameState.bullets.forEach((bullet, bulletIndex) => {
            gameState.enemies.forEach((enemy, enemyIndex) => {
                if (this.checkCollision(bullet, enemy)) {
                    gameState.bullets.splice(bulletIndex, 1);
                    gameState.enemies.splice(enemyIndex, 1);
                    gameState.score += 10;
                    scoreElement.innerHTML = this.currentLanguage === 'en' ? `Score: ${gameState.score}` : `स्कोर: ${gameState.score}`;
                    this.triggerHattoriReaction('correct_answer');
                }
            });
        });
        
        // Check player-enemy collisions
        gameState.enemies.forEach((enemy, enemyIndex) => {
            if (this.checkCollision(gameState.player, enemy)) {
                gameState.enemies.splice(enemyIndex, 1);
                gameState.lives--;
                livesElement.innerHTML = this.currentLanguage === 'en' ? `Lives: ${gameState.lives}` : `जीवन: ${gameState.lives}`;
                
                if (gameState.lives <= 0) {
                    this.shooterGameOver(canvas, ctx, gameState, scoreElement, livesElement);
                    return;
                }
            }
        });
        
        this.drawShooterGame(canvas, ctx, gameState);
    }

    drawShooterGame(canvas, ctx, gameState) {
        // Clear canvas
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw stars background
        ctx.fillStyle = '#fff';
        for (let i = 0; i < 50; i++) {
            const x = (i * 37) % canvas.width;
            const y = (i * 23) % canvas.height;
            ctx.fillRect(x, y, 1, 1);
        }
        
        // Draw player (spaceship)
        ctx.fillStyle = '#0f0';
        ctx.fillRect(gameState.player.x, gameState.player.y, gameState.player.width, gameState.player.height);
        
        // Draw bullets
        ctx.fillStyle = '#ff0';
        gameState.bullets.forEach(bullet => {
            ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
        });
        
        // Draw enemies
        ctx.fillStyle = '#f00';
        gameState.enemies.forEach(enemy => {
            ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
        });
    }

    shootBullet(gameState) {
        gameState.bullets.push({
            x: gameState.player.x + gameState.player.width / 2 - 2,
            y: gameState.player.y,
            width: 4,
            height: 10
        });
    }

    spawnEnemy(canvas, gameState) {
        gameState.enemies.push({
            x: Math.random() * (canvas.width - 30),
            y: -30,
            width: 30,
            height: 30
        });
    }

    checkCollision(rect1, rect2) {
        return rect1.x < rect2.x + rect2.width &&
               rect1.x + rect1.width > rect2.x &&
               rect1.y < rect2.y + rect2.height &&
               rect1.y + rect1.height > rect2.y;
    }

    shooterGameOver(canvas, ctx, gameState, scoreElement, livesElement) {
        clearInterval(gameState.gameLoop);
        gameState.gameRunning = false;
        
        // Show game over message
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#fff';
        ctx.font = '24px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(this.currentLanguage === 'en' ? 'Game Over!' : 'खेल समाप्त!', canvas.width/2, canvas.height/2 - 20);
        ctx.fillText(this.currentLanguage === 'en' ? `Score: ${gameState.score}` : `स्कोर: ${gameState.score}`, canvas.width/2, canvas.height/2 + 20);
        
        this.triggerHattoriReaction('game_complete');
    }

    startRacingGame() {
        const gameContainer = document.createElement('div');
        gameContainer.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
        
        gameContainer.innerHTML = `
            <div class="game-container max-w-2xl w-full">
                <div class="text-center mb-4">
                    <h3 class="text-2xl font-bold text-red-600 mb-2">
                        <span data-en="Car Racing">कार रेसिंग</span>
                    </h3>
                    <div class="flex justify-between items-center mb-4">
                        <div class="game-score text-lg font-semibold">
                            <span data-en="Score: 0">स्कोर: 0</span>
                        </div>
                        <div class="game-timer text-lg font-semibold">
                            <span data-en="Speed: 0">गति: 0</span>
                        </div>
                    </div>
                </div>
                
                <div class="bg-gray-800 rounded-lg p-4 mb-4">
                    <canvas id="racingCanvas" width="400" height="600" class="border border-gray-600 mx-auto block"></canvas>
                </div>
                
                <div class="text-center">
                    <div class="mb-4">
                        <span data-en="Use Arrow Keys to Steer">स्टीयर करने के लिए तीर कुंजियों का उपयोग करें</span>
                    </div>
                    <button id="startRacingGame" class="btn-primary mr-2">
                        <span data-en="Start Game">खेल शुरू करें</span>
                    </button>
                    <button id="pauseRacingGame" class="btn-secondary mr-2" disabled>
                        <span data-en="Pause">रोकें</span>
                    </button>
                    <button id="closeRacingGame" class="btn-outline">
                        <i data-lucide="x" class="w-5 h-5"></i>
                        <span data-en="Close">बंद करें</span>
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(gameContainer);
        this.initializeIcons();
        this.updateAllText();
        
        const canvas = gameContainer.querySelector('#racingCanvas');
        const ctx = canvas.getContext('2d');
        const scoreElement = gameContainer.querySelector('.game-score');
        const speedElement = gameContainer.querySelector('.game-timer');
        
        let gameState = {
            player: {x: 200, y: 500, width: 40, height: 60},
            obstacles: [],
            score: 0,
            speed: 0,
            gameRunning: false,
            gameLoop: null,
            lastObstacleSpawn: 0,
            keys: {}
        };
        
        // Game controls
        const startBtn = gameContainer.querySelector('#startRacingGame');
        const pauseBtn = gameContainer.querySelector('#pauseRacingGame');
        const closeBtn = gameContainer.querySelector('#closeRacingGame');
        
        startBtn.addEventListener('click', () => {
            if (!gameState.gameRunning) {
                this.startRacingLoop(canvas, ctx, gameState, scoreElement, speedElement);
                startBtn.disabled = true;
                pauseBtn.disabled = false;
            }
        });
        
        pauseBtn.addEventListener('click', () => {
            if (gameState.gameRunning) {
                clearInterval(gameState.gameLoop);
                gameState.gameRunning = false;
                startBtn.disabled = false;
                pauseBtn.disabled = true;
            }
        });
        
        closeBtn.addEventListener('click', () => {
            if (gameState.gameLoop) {
                clearInterval(gameState.gameLoop);
            }
            gameContainer.remove();
        });
        
        // Keyboard controls
        document.addEventListener('keydown', (e) => {
            if (!gameState.gameRunning) return;
            gameState.keys[e.key] = true;
        });
        
        document.addEventListener('keyup', (e) => {
            gameState.keys[e.key] = false;
        });
        
        // Initial draw
        this.drawRacingGame(canvas, ctx, gameState);
    }

    startRacingLoop(canvas, ctx, gameState, scoreElement, speedElement) {
        gameState.gameRunning = true;
        
        gameState.gameLoop = setInterval(() => {
            this.updateRacingGame(canvas, ctx, gameState, scoreElement, speedElement);
        }, 50);
    }

    updateRacingGame(canvas, ctx, gameState, scoreElement, speedElement) {
        // Move player
        if (gameState.keys['ArrowLeft'] && gameState.player.x > 50) {
            gameState.player.x -= 5;
        }
        if (gameState.keys['ArrowRight'] && gameState.player.x < canvas.width - gameState.player.width - 50) {
            gameState.player.x += 5;
        }
        
        // Increase speed over time
        gameState.speed += 0.1;
        
        // Spawn obstacles
        if (Date.now() - gameState.lastObstacleSpawn > 2000 - gameState.speed * 10) {
            this.spawnRacingObstacle(canvas, gameState);
            gameState.lastObstacleSpawn = Date.now();
        }
        
        // Move obstacles
        gameState.obstacles = gameState.obstacles.filter(obstacle => {
            obstacle.y += 3 + gameState.speed * 0.5;
            return obstacle.y < canvas.height;
        });
        
        // Check collisions
        gameState.obstacles.forEach((obstacle, index) => {
            if (this.checkCollision(gameState.player, obstacle)) {
                this.racingGameOver(canvas, ctx, gameState, scoreElement, speedElement);
                return;
            }
        });
        
        // Update score
        gameState.score += Math.floor(gameState.speed);
        scoreElement.innerHTML = this.currentLanguage === 'en' ? `Score: ${gameState.score}` : `स्कोर: ${gameState.score}`;
        speedElement.innerHTML = this.currentLanguage === 'en' ? `Speed: ${Math.floor(gameState.speed)}` : `गति: ${Math.floor(gameState.speed)}`;
        
        this.drawRacingGame(canvas, ctx, gameState);
    }

    drawRacingGame(canvas, ctx, gameState) {
        // Clear canvas
        ctx.fillStyle = '#2D5016';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw road
        ctx.fillStyle = '#404040';
        ctx.fillRect(50, 0, canvas.width - 100, canvas.height);
        
        // Draw road lines
        ctx.fillStyle = '#FFFF00';
        for (let i = 0; i < canvas.height; i += 40) {
            ctx.fillRect(canvas.width / 2 - 2, i, 4, 20);
        }
        
        // Draw player car
        ctx.fillStyle = '#0066CC';
        ctx.fillRect(gameState.player.x, gameState.player.y, gameState.player.width, gameState.player.height);
        
        // Draw car details
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(gameState.player.x + 5, gameState.player.y + 10, 30, 15);
        ctx.fillRect(gameState.player.x + 5, gameState.player.y + 35, 30, 15);
        
        // Draw obstacles
        ctx.fillStyle = '#CC0000';
        gameState.obstacles.forEach(obstacle => {
            ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
        });
    }

    spawnRacingObstacle(canvas, gameState) {
        const laneWidth = (canvas.width - 100) / 3;
        const lanes = [50 + laneWidth * 0.5, 50 + laneWidth * 1.5, 50 + laneWidth * 2.5];
        const randomLane = lanes[Math.floor(Math.random() * lanes.length)];
        
        gameState.obstacles.push({
            x: randomLane - 20,
            y: -60,
            width: 40,
            height: 60
        });
    }

    racingGameOver(canvas, ctx, gameState, scoreElement, speedElement) {
        clearInterval(gameState.gameLoop);
        gameState.gameRunning = false;
        
        // Show game over message
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#fff';
        ctx.font = '24px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(this.currentLanguage === 'en' ? 'Crash! Game Over!' : 'दुर्घटना! खेल समाप्त!', canvas.width/2, canvas.height/2 - 20);
        ctx.fillText(this.currentLanguage === 'en' ? `Score: ${gameState.score}` : `स्कोर: ${gameState.score}`, canvas.width/2, canvas.height/2 + 20);
        
        this.triggerHattoriReaction('game_complete');
    }

    startJumpingGame() {
        alert(this.currentLanguage === 'en' ? 'Jumping game coming soon!' : 'कूदने का खेल जल्द आ रहा है!');
    }

    startMatch3Game() {
        const gameContainer = document.createElement('div');
        gameContainer.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
        
        gameContainer.innerHTML = `
            <div class="game-container max-w-2xl w-full">
                <div class="text-center mb-4">
                    <h3 class="text-2xl font-bold text-purple-600 mb-2">
                        <span data-en="Match 3 Puzzle">मैच 3 पहेली</span>
                    </h3>
                    <div class="flex justify-between items-center mb-4">
                        <div class="game-score text-lg font-semibold">
                            <span data-en="Score: 0">स्कोर: 0</span>
                        </div>
                        <div class="game-timer text-lg font-semibold">
                            <span data-en="Moves: 30">चालें: 30</span>
                        </div>
                    </div>
                </div>
                
                <div class="bg-white rounded-lg p-4 mb-4">
                    <div id="match3Grid" class="grid grid-cols-8 gap-1 mx-auto" style="width: 320px;">
                        <!-- Grid will be generated here -->
                    </div>
                </div>
                
                <div class="text-center">
                    <div class="mb-4">
                        <span data-en="Click and drag to swap gems">रत्नों को बदलने के लिए क्लिक करें और खींचें</span>
                    </div>
                    <button id="startMatch3Game" class="btn-primary mr-2">
                        <span data-en="Start Game">खेल शुरू करें</span>
                    </button>
                    <button id="shuffleMatch3Game" class="btn-secondary mr-2">
                        <span data-en="Shuffle">फेरबदल</span>
                    </button>
                    <button id="closeMatch3Game" class="btn-outline">
                        <i data-lucide="x" class="w-5 h-5"></i>
                        <span data-en="Close">बंद करें</span>
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(gameContainer);
        this.initializeIcons();
        this.updateAllText();
        
        const grid = gameContainer.querySelector('#match3Grid');
        const scoreElement = gameContainer.querySelector('.game-score');
        const movesElement = gameContainer.querySelector('.game-timer');
        
        let gameState = {
            grid: [],
            score: 0,
            moves: 30,
            selectedGem: null,
            gameRunning: false
        };
        
        // Initialize grid
        this.initializeMatch3Grid(grid, gameState);
        
        // Game controls
        const startBtn = gameContainer.querySelector('#startMatch3Game');
        const shuffleBtn = gameContainer.querySelector('#shuffleMatch3Game');
        const closeBtn = gameContainer.querySelector('#closeMatch3Game');
        
        startBtn.addEventListener('click', () => {
            gameState.gameRunning = true;
            startBtn.disabled = true;
        });
        
        shuffleBtn.addEventListener('click', () => {
            this.initializeMatch3Grid(grid, gameState);
        });
        
        closeBtn.addEventListener('click', () => {
            gameContainer.remove();
        });
        
        // Add click handlers to gems
        this.addMatch3ClickHandlers(grid, gameState, scoreElement, movesElement);
    }

    initializeMatch3Grid(grid, gameState) {
        const colors = ['🔴', '🟡', '🟢', '🔵', '🟣', '🟠'];
        gameState.grid = [];
        
        // Create 8x8 grid
        for (let row = 0; row < 8; row++) {
            gameState.grid[row] = [];
            for (let col = 0; col < 8; col++) {
                let color;
                do {
                    color = colors[Math.floor(Math.random() * colors.length)];
                } while (this.wouldCreateMatch(gameState.grid, row, col, color));
                
                gameState.grid[row][col] = color;
            }
        }
        
        this.renderMatch3Grid(grid, gameState);
    }

    wouldCreateMatch(grid, row, col, color) {
        // Check horizontal match
        if (col >= 2 && grid[row][col-1] === color && grid[row][col-2] === color) {
            return true;
        }
        
        // Check vertical match
        if (row >= 2 && grid[row-1][col] === color && grid[row-2][col] === color) {
            return true;
        }
        
        return false;
    }

    renderMatch3Grid(grid, gameState) {
        grid.innerHTML = '';
        
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 8; col++) {
                const gem = document.createElement('div');
                gem.className = 'w-8 h-8 flex items-center justify-center text-2xl cursor-pointer border border-gray-300 hover:border-gray-500 transition-all duration-200';
                gem.textContent = gameState.grid[row][col];
                gem.dataset.row = row;
                gem.dataset.col = col;
                grid.appendChild(gem);
            }
        }
    }

    addMatch3ClickHandlers(grid, gameState, scoreElement, movesElement) {
        grid.addEventListener('click', (e) => {
            if (!gameState.gameRunning || gameState.moves <= 0) return;
            
            const gem = e.target;
            if (!gem.dataset.row) return;
            
            const row = parseInt(gem.dataset.row);
            const col = parseInt(gem.dataset.col);
            
            if (gameState.selectedGem === null) {
                // Select first gem
                gameState.selectedGem = {row, col};
                gem.classList.add('ring-2', 'ring-blue-500');
            } else {
                // Try to swap gems
                const prevRow = gameState.selectedGem.row;
                const prevCol = gameState.selectedGem.col;
                
                // Check if gems are adjacent
                if (Math.abs(row - prevRow) + Math.abs(col - prevCol) === 1) {
                    this.swapGems(gameState, prevRow, prevCol, row, col);
                    
                    // Check for matches
                    const matches = this.findMatches(gameState);
                    if (matches.length > 0) {
                        this.processMatches(gameState, matches, scoreElement);
                        this.removeMatches(gameState, matches);
                        this.dropGems(gameState);
                        this.fillEmptySpaces(gameState);
                        this.renderMatch3Grid(grid, gameState);
                        this.addMatch3ClickHandlers(grid, gameState, scoreElement, movesElement);
                    } else {
                        // Swap back if no matches
                        this.swapGems(gameState, prevRow, prevCol, row, col);
                    }
                    
                    gameState.moves--;
                    movesElement.innerHTML = this.currentLanguage === 'en' ? `Moves: ${gameState.moves}` : `चालें: ${gameState.moves}`;
                    
                    if (gameState.moves <= 0) {
                        this.match3GameOver(gameState, scoreElement);
                    }
                }
                
                // Clear selection
                gameState.selectedGem = null;
                grid.querySelectorAll('.ring-2').forEach(el => el.classList.remove('ring-2', 'ring-blue-500'));
            }
        });
    }

    swapGems(gameState, row1, col1, row2, col2) {
        const temp = gameState.grid[row1][col1];
        gameState.grid[row1][col1] = gameState.grid[row2][col2];
        gameState.grid[row2][col2] = temp;
    }

    findMatches(gameState) {
        const matches = [];
        
        // Check horizontal matches
        for (let row = 0; row < 8; row++) {
            for (let col = 0; col < 6; col++) {
                if (gameState.grid[row][col] === gameState.grid[row][col+1] && 
                    gameState.grid[row][col] === gameState.grid[row][col+2]) {
                    matches.push({row, col, direction: 'horizontal', length: 3});
                }
            }
        }
        
        // Check vertical matches
        for (let row = 0; row < 6; row++) {
            for (let col = 0; col < 8; col++) {
                if (gameState.grid[row][col] === gameState.grid[row+1][col] && 
                    gameState.grid[row][col] === gameState.grid[row+2][col]) {
                    matches.push({row, col, direction: 'vertical', length: 3});
                }
            }
        }
        
        return matches;
    }

    processMatches(gameState, matches) {
        gameState.score += matches.length * 100;
        this.triggerHattoriReaction('correct_answer');
    }

    removeMatches(gameState, matches) {
        matches.forEach(match => {
            if (match.direction === 'horizontal') {
                for (let i = 0; i < match.length; i++) {
                    gameState.grid[match.row][match.col + i] = null;
                }
            } else {
                for (let i = 0; i < match.length; i++) {
                    gameState.grid[match.row + i][match.col] = null;
                }
            }
        });
    }

    dropGems(gameState) {
        for (let col = 0; col < 8; col++) {
            let writePos = 7;
            for (let row = 7; row >= 0; row--) {
                if (gameState.grid[row][col] !== null) {
                    gameState.grid[writePos][col] = gameState.grid[row][col];
                    if (writePos !== row) {
                        gameState.grid[row][col] = null;
                    }
                    writePos--;
                }
            }
        }
    }

    fillEmptySpaces(gameState) {
        const colors = ['🔴', '🟡', '🟢', '🔵', '🟣', '🟠'];
        
        for (let col = 0; col < 8; col++) {
            for (let row = 0; row < 8; row++) {
                if (gameState.grid[row][col] === null) {
                    gameState.grid[row][col] = colors[Math.floor(Math.random() * colors.length)];
                }
            }
        }
    }

    match3GameOver(gameState, scoreElement) {
        alert(this.currentLanguage === 'en' ? `Game Over! Final Score: ${gameState.score}` : `खेल समाप्त! अंतिम स्कोर: ${gameState.score}`);
        this.triggerHattoriReaction('game_complete');
    }

    startBubbleShooterGame() {
        alert(this.currentLanguage === 'en' ? 'Bubble Shooter game coming soon!' : 'बबल शूटर खेल जल्द आ रहा है!');
    }

    startBlockBreakerGame() {
        alert(this.currentLanguage === 'en' ? 'Block Breaker game coming soon!' : 'ब्लॉक ब्रेकर खेल जल्द आ रहा है!');
    }

    startMathRacerGame() {
        alert(this.currentLanguage === 'en' ? 'Math Racer game coming soon!' : 'गणित रेसर खेल जल्द आ रहा है!');
    }

    startMathQuestGame() {
        // Create game container
        const gameContainer = document.createElement('div');
        gameContainer.className = 'fixed inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 z-50 flex items-center justify-center';
        gameContainer.innerHTML = `
            <div class="bg-white rounded-2xl p-8 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
                <div class="flex justify-between items-center mb-6">
                    <h2 class="text-3xl font-bold text-purple-800 flex items-center gap-3">
                        <span>🗺️</span>
                        <span data-en="Math Quest: Treasure Hunt">गणित खोज: खजाना शिकार</span>
                    </h2>
                    <button id="closeMathQuest" class="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors">
                        <span data-en="Close">बंद करें</span>
                    </button>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <!-- Game Map -->
                    <div class="lg:col-span-2">
                        <div class="bg-gradient-to-br from-green-100 to-blue-100 rounded-xl p-6 border-4 border-yellow-400">
                            <h3 class="text-xl font-bold text-green-800 mb-4 text-center">
                                <span data-en="Treasure Island Map">खजाना द्वीप का नक्शा</span>
                            </h3>
                            <div id="treasureMap" class="grid grid-cols-5 gap-2 mb-4">
                                <!-- Map tiles will be generated here -->
                            </div>
                            <div class="text-center">
                                <div class="bg-yellow-200 rounded-lg p-3 mb-2">
                                    <span class="font-bold text-lg" data-en="Level: ">स्तर: </span>
                                    <span id="currentLevel" class="text-2xl font-bold text-purple-600">1</span>
                                </div>
                                <div class="bg-blue-200 rounded-lg p-3">
                                    <span class="font-bold text-lg" data-en="Treasures Found: ">मिले खजाने: </span>
                                    <span id="treasuresFound" class="text-2xl font-bold text-green-600">0</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Math Problem Area -->
                    <div class="lg:col-span-1">
                        <div class="bg-gradient-to-br from-pink-100 to-purple-100 rounded-xl p-6 border-4 border-pink-400">
                            <h3 class="text-xl font-bold text-purple-800 mb-4 text-center">
                                <span data-en="Solve to Find Treasure!">खजाना खोजने के लिए हल करें!</span>
                            </h3>
                            <div id="mathProblem" class="bg-white rounded-lg p-4 mb-4 text-center">
                                <div class="text-2xl font-bold text-gray-800 mb-2" id="problemText">5 + 3 = ?</div>
                                <div class="flex gap-2 justify-center mb-4">
                                    <button class="answer-btn bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors" data-answer="6">6</button>
                                    <button class="answer-btn bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors" data-answer="8">8</button>
                                    <button class="answer-btn bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors" data-answer="7">7</button>
                                </div>
                            </div>
                            <div id="feedback" class="text-center font-bold text-lg mb-4 hidden"></div>
                            <div class="text-center">
                                <button id="nextLevel" class="bg-green-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-600 transition-colors hidden">
                                    <span data-en="Next Level">अगला स्तर</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Instructions -->
                <div class="mt-6 bg-yellow-100 rounded-lg p-4 border-2 border-yellow-400">
                    <h4 class="font-bold text-yellow-800 mb-2">
                        <span data-en="How to Play:">कैसे खेलें:</span>
                    </h4>
                    <ul class="text-yellow-700 text-sm space-y-1">
                        <li data-en="• Click on treasure chests on the map to reveal math problems">• नक्शे पर खजाने के संदूकों पर क्लिक करें</li>
                        <li data-en="• Solve the math problem correctly to collect the treasure">• गणित की समस्या को सही तरीके से हल करें</li>
                        <li data-en="• Find all treasures to unlock the next level">• अगला स्तर खोलने के लिए सभी खजाने खोजें</li>
                        <li data-en="• Each level has harder math problems">• हर स्तर में कठिन गणित की समस्याएं हैं</li>
                    </ul>
                </div>
            </div>
        `;

        document.body.appendChild(gameContainer);

        // Game state
        const gameState = {
            currentLevel: 1,
            treasuresFound: 0,
            totalTreasures: 5,
            currentProblem: null,
            correctAnswer: null,
            mapTiles: [],
            isGameActive: true
        };

        // Initialize the game
        this.initializeTreasureMap(gameState);
        this.generateMathProblem(gameState);
        this.setupMathQuestEventListeners(gameContainer, gameState);
        
        // Trigger Hattori reaction
        this.triggerHattoriReaction('game_ready');
    }

    initializeTreasureMap(gameState) {
        const mapContainer = document.getElementById('treasureMap');
        mapContainer.innerHTML = '';
        gameState.mapTiles = [];

        // Create 5x5 grid
        for (let row = 0; row < 5; row++) {
            for (let col = 0; col < 5; col++) {
                const tile = document.createElement('div');
                tile.className = 'aspect-square bg-green-300 border-2 border-green-500 rounded-lg flex items-center justify-center text-2xl cursor-pointer hover:bg-green-400 transition-colors';
                tile.dataset.row = row;
                tile.dataset.col = col;
                
                // Randomly place treasures (but not too many)
                const hasTreasure = Math.random() < 0.2 && gameState.mapTiles.filter(t => t.hasTreasure).length < gameState.totalTreasures;
                if (hasTreasure) {
                    tile.innerHTML = '📦';
                    tile.classList.add('treasure-tile');
                    tile.dataset.hasTreasure = 'true';
                } else {
                    tile.innerHTML = '🌿';
                }

                gameState.mapTiles.push({
                    element: tile,
                    hasTreasure: hasTreasure,
                    found: false,
                    row: row,
                    col: col
                });

                mapContainer.appendChild(tile);
            }
        }
    }

    generateMathProblem(gameState) {
        const level = gameState.currentLevel;
        let problem, answer;

        // Generate problems based on level
        if (level === 1) {
            // Simple addition (1-10)
            const a = Math.floor(Math.random() * 10) + 1;
            const b = Math.floor(Math.random() * 10) + 1;
            problem = `${a} + ${b} = ?`;
            answer = a + b;
        } else if (level === 2) {
            // Simple subtraction (1-20)
            const a = Math.floor(Math.random() * 15) + 5;
            const b = Math.floor(Math.random() * a) + 1;
            problem = `${a} - ${b} = ?`;
            answer = a - b;
        } else if (level === 3) {
            // Simple multiplication (1-5)
            const a = Math.floor(Math.random() * 5) + 1;
            const b = Math.floor(Math.random() * 5) + 1;
            problem = `${a} × ${b} = ?`;
            answer = a * b;
        } else {
            // Mixed operations
            const operations = ['+', '-', '×'];
            const op = operations[Math.floor(Math.random() * operations.length)];
            let a, b;
            
            if (op === '+') {
                a = Math.floor(Math.random() * 15) + 1;
                b = Math.floor(Math.random() * 15) + 1;
                answer = a + b;
            } else if (op === '-') {
                a = Math.floor(Math.random() * 20) + 10;
                b = Math.floor(Math.random() * a) + 1;
                answer = a - b;
            } else {
                a = Math.floor(Math.random() * 6) + 1;
                b = Math.floor(Math.random() * 6) + 1;
                answer = a * b;
            }
            
            problem = `${a} ${op} ${b} = ?`;
        }

        // Update problem display
        document.getElementById('problemText').textContent = problem;
        gameState.currentProblem = problem;
        gameState.correctAnswer = answer;

        // Generate wrong answers
        const wrongAnswers = [];
        while (wrongAnswers.length < 2) {
            const wrong = answer + Math.floor(Math.random() * 10) - 5;
            if (wrong !== answer && wrong > 0 && !wrongAnswers.includes(wrong)) {
                wrongAnswers.push(wrong);
            }
        }

        // Shuffle answers
        const allAnswers = [answer, ...wrongAnswers].sort(() => Math.random() - 0.5);
        
        // Update answer buttons
        const answerButtons = document.querySelectorAll('.answer-btn');
        answerButtons.forEach((btn, index) => {
            btn.textContent = allAnswers[index];
            btn.dataset.answer = allAnswers[index];
        });
    }

    setupMathQuestEventListeners(gameContainer, gameState) {
        // Close button
        document.getElementById('closeMathQuest').addEventListener('click', () => {
            document.body.removeChild(gameContainer);
        });

        // Map tile clicks
        document.getElementById('treasureMap').addEventListener('click', (e) => {
            if (!gameState.isGameActive) return;
            
            const tile = e.target.closest('[data-row]');
            if (!tile) return;

            const row = parseInt(tile.dataset.row);
            const col = parseInt(tile.dataset.col);
            const tileData = gameState.mapTiles.find(t => t.row === row && t.col === col);

            if (tileData && tileData.hasTreasure && !tileData.found) {
                // Show math problem
                document.getElementById('mathProblem').classList.remove('hidden');
                this.triggerHattoriReaction('game_ready');
            } else if (tileData && !tileData.hasTreasure) {
                // Show feedback for empty tile
                this.showMathQuestFeedback('empty', gameState);
            }
        });

        // Answer button clicks
        document.getElementById('mathProblem').addEventListener('click', (e) => {
            if (!gameState.isGameActive) return;
            
            const button = e.target.closest('.answer-btn');
            if (!button) return;

            const selectedAnswer = parseInt(button.dataset.answer);
            const isCorrect = selectedAnswer === gameState.correctAnswer;

            if (isCorrect) {
                this.handleCorrectAnswer(gameState);
            } else {
                this.handleWrongAnswer(gameState);
            }
        });

        // Next level button
        document.getElementById('nextLevel').addEventListener('click', () => {
            gameState.currentLevel++;
            gameState.treasuresFound = 0;
            gameState.totalTreasures = Math.min(5 + gameState.currentLevel, 8);
            
            this.initializeTreasureMap(gameState);
            this.generateMathProblem(gameState);
            this.hideMathQuestFeedback();
            
            document.getElementById('currentLevel').textContent = gameState.currentLevel;
            document.getElementById('treasuresFound').textContent = '0';
            document.getElementById('nextLevel').classList.add('hidden');
            document.getElementById('mathProblem').classList.remove('hidden');
        });
    }

    handleCorrectAnswer(gameState) {
        gameState.treasuresFound++;
        document.getElementById('treasuresFound').textContent = gameState.treasuresFound;
        
        // Mark current treasure as found
        const currentTreasure = gameState.mapTiles.find(t => t.hasTreasure && !t.found);
        if (currentTreasure) {
            currentTreasure.found = true;
            currentTreasure.element.innerHTML = '💎';
            currentTreasure.element.classList.add('found-treasure');
        }

        this.showMathQuestFeedback('correct', gameState);
        this.triggerHattoriReaction('correct_answer');

        // Check if level is complete
        if (gameState.treasuresFound >= gameState.totalTreasures) {
            setTimeout(() => {
                this.showLevelComplete(gameState);
            }, 1500);
        } else {
            // Generate new problem
            setTimeout(() => {
                this.generateMathProblem(gameState);
                this.hideMathQuestFeedback();
            }, 1500);
        }
    }

    handleWrongAnswer(gameState) {
        this.showMathQuestFeedback('wrong', gameState);
        this.triggerHattoriReaction('wrong_answer');
        
        // Generate new problem after delay
        setTimeout(() => {
            this.generateMathProblem(gameState);
            this.hideMathQuestFeedback();
        }, 2000);
    }

    showMathQuestFeedback(type, gameState) {
        const feedback = document.getElementById('feedback');
        feedback.classList.remove('hidden');

        if (type === 'correct') {
            feedback.textContent = this.currentLanguage === 'en' ? '🎉 Correct! Great job!' : '🎉 सही! बहुत बढ़िया!';
            feedback.className = 'text-center font-bold text-lg mb-4 text-green-600';
        } else if (type === 'wrong') {
            feedback.textContent = this.currentLanguage === 'en' ? '❌ Try again! You can do it!' : '❌ फिर से कोशिश करें! आप कर सकते हैं!';
            feedback.className = 'text-center font-bold text-lg mb-4 text-red-600';
        } else if (type === 'empty') {
            feedback.textContent = this.currentLanguage === 'en' ? '🌿 No treasure here! Keep looking!' : '🌿 यहाँ कोई खजाना नहीं! खोजते रहें!';
            feedback.className = 'text-center font-bold text-lg mb-4 text-yellow-600';
        }
    }

    hideMathQuestFeedback() {
        const feedback = document.getElementById('feedback');
        feedback.classList.add('hidden');
    }

    showLevelComplete(gameState) {
        const feedback = document.getElementById('feedback');
        feedback.textContent = this.currentLanguage === 'en' 
            ? `🎊 Level ${gameState.currentLevel} Complete! Well done!` 
            : `🎊 स्तर ${gameState.currentLevel} पूरा! बहुत बढ़िया!`;
        feedback.className = 'text-center font-bold text-lg mb-4 text-purple-600';
        feedback.classList.remove('hidden');

        document.getElementById('nextLevel').classList.remove('hidden');
        document.getElementById('mathProblem').classList.add('hidden');
        
        this.triggerHattoriReaction('level_complete');
    }

    startWordBuilderGame() {
        // Create game container
        const gameContainer = document.createElement('div');
        gameContainer.className = 'fixed inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 z-50 flex items-center justify-center';
        gameContainer.innerHTML = `
            <div class="bg-white rounded-2xl p-8 max-w-6xl w-full mx-4 max-h-[90vh] overflow-y-auto">
                <div class="flex justify-between items-center mb-6">
                    <h2 class="text-3xl font-bold text-purple-800 flex items-center gap-3">
                        <span>🔤</span>
                        <span data-en="Word Builder Challenge">शब्द निर्माण चुनौती</span>
                    </h2>
                    <button id="closeWordBuilder" class="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors">
                        <span data-en="Close">बंद करें</span>
                    </button>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <!-- Game Area -->
                    <div class="lg:col-span-2">
                        <div class="bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl p-6 border-4 border-blue-400 relative overflow-hidden" style="height: 500px;">
                            <h3 class="text-xl font-bold text-blue-800 mb-4 text-center">
                                <span data-en="Drag Letters to Build Words!">शब्द बनाने के लिए अक्षरों को खींचें!</span>
                            </h3>
                            
                            <!-- Target Word Display -->
                            <div class="text-center mb-4">
                                <div class="bg-white rounded-lg p-4 border-2 border-blue-300 inline-block">
                                    <div class="text-lg font-bold text-gray-600 mb-2" data-en="Target Word:">लक्ष्य शब्द:</div>
                                    <div id="targetWord" class="text-2xl font-bold text-blue-800 min-h-[2rem] flex items-center justify-center gap-2">
                                        <!-- Target word will be displayed here -->
                                    </div>
                                </div>
                            </div>

                            <!-- Word Building Area -->
                            <div class="bg-white rounded-lg p-4 border-2 border-green-300 mb-4">
                                <div class="text-lg font-bold text-gray-600 mb-2" data-en="Your Word:">आपका शब्द:</div>
                                <div id="wordBuilder" class="min-h-[3rem] flex items-center justify-center gap-2 flex-wrap border-2 border-dashed border-gray-300 rounded-lg p-2">
                                    <!-- Built word will be displayed here -->
                                </div>
                            </div>

                            <!-- Falling Letters Area -->
                            <div id="fallingLettersArea" class="absolute top-20 left-0 right-0 bottom-20 overflow-hidden">
                                <!-- Letters will fall here -->
                            </div>

                            <!-- Game Controls -->
                            <div class="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                                <button id="checkWord" class="bg-green-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-green-600 transition-colors disabled:opacity-50" disabled>
                                    <span data-en="Check Word">शब्द जांचें</span>
                                </button>
                                <button id="clearWord" class="bg-yellow-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-yellow-600 transition-colors">
                                    <span data-en="Clear">साफ करें</span>
                                </button>
                                <button id="hint" class="bg-purple-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-purple-600 transition-colors">
                                    <span data-en="Hint">संकेत</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Game Info & Progress -->
                    <div class="lg:col-span-1">
                        <div class="bg-gradient-to-br from-green-100 to-blue-100 rounded-xl p-6 border-4 border-green-400">
                            <h3 class="text-xl font-bold text-green-800 mb-4 text-center">
                                <span data-en="Game Progress">खेल प्रगति</span>
                            </h3>
                            
                            <div class="space-y-4">
                                <div class="bg-white rounded-lg p-3 text-center">
                                    <div class="text-sm font-bold text-gray-600" data-en="Level:">स्तर:</div>
                                    <div id="currentLevel" class="text-2xl font-bold text-purple-600">1</div>
                                </div>
                                
                                <div class="bg-white rounded-lg p-3 text-center">
                                    <div class="text-sm font-bold text-gray-600" data-en="Words Completed:">पूरे शब्द:</div>
                                    <div id="wordsCompleted" class="text-2xl font-bold text-green-600">0</div>
                                </div>
                                
                                <div class="bg-white rounded-lg p-3 text-center">
                                    <div class="text-sm font-bold text-gray-600" data-en="Score:">स्कोर:</div>
                                    <div id="gameScore" class="text-2xl font-bold text-blue-600">0</div>
                                </div>
                                
                                <div class="bg-white rounded-lg p-3 text-center">
                                    <div class="text-sm font-bold text-gray-600" data-en="Time Left:">बचा समय:</div>
                                    <div id="timeLeft" class="text-2xl font-bold text-orange-600">60</div>
                                </div>
                            </div>

                            <!-- Hint Display -->
                            <div id="hintDisplay" class="mt-4 bg-yellow-100 rounded-lg p-3 hidden">
                                <div class="text-sm font-bold text-yellow-800" data-en="Hint:">संकेत:</div>
                                <div id="hintText" class="text-yellow-700"></div>
                            </div>

                            <!-- Feedback -->
                            <div id="feedback" class="mt-4 text-center font-bold text-lg hidden"></div>
                        </div>
                    </div>
                </div>

                <!-- Instructions -->
                <div class="mt-6 bg-yellow-100 rounded-lg p-4 border-2 border-yellow-400">
                    <h4 class="font-bold text-yellow-800 mb-2">
                        <span data-en="How to Play:">कैसे खेलें:</span>
                    </h4>
                    <ul class="text-yellow-700 text-sm space-y-1">
                        <li data-en="• Drag falling letters to the word building area">• गिरते अक्षरों को शब्द निर्माण क्षेत्र में खींचें</li>
                        <li data-en="• Arrange letters to spell the target word">• लक्ष्य शब्द की वर्तनी के लिए अक्षरों को व्यवस्थित करें</li>
                        <li data-en="• Click 'Check Word' to verify your spelling">• अपनी वर्तनी जांचने के लिए 'शब्द जांचें' पर क्लिक करें</li>
                        <li data-en="• Use hints if you need help">• मदद की जरूरत हो तो संकेत का उपयोग करें</li>
                        <li data-en="• Complete words before time runs out">• समय समाप्त होने से पहले शब्द पूरे करें</li>
                    </ul>
                </div>
            </div>
        `;

        document.body.appendChild(gameContainer);

        // Game state
        const gameState = {
            currentLevel: 1,
            wordsCompleted: 0,
            score: 0,
            timeLeft: 60,
            currentWord: '',
            targetWord: '',
            builtWord: '',
            fallingLetters: [],
            gameRunning: false,
            gameLoop: null,
            letterSpawnTimer: null,
            gameTimer: null,
            words: this.getWordList(),
            currentWordIndex: 0,
            hintsUsed: 0
        };

        // Initialize the game
        this.initializeWordBuilder(gameState);
        this.setupWordBuilderEventListeners(gameContainer, gameState);
        
        // Trigger Hattori reaction
        this.triggerHattoriReaction('game_ready');
    }

    getWordList() {
        return [
            // Level 1 - 3 letter words
            { word: 'CAT', hint: 'A furry pet that meows', difficulty: 1, category: 'animals' },
            { word: 'DOG', hint: 'A loyal pet that barks', difficulty: 1, category: 'animals' },
            { word: 'SUN', hint: 'Bright star in our sky', difficulty: 1, category: 'nature' },
            { word: 'CAR', hint: 'Vehicle with four wheels', difficulty: 1, category: 'transport' },
            { word: 'HAT', hint: 'Worn on your head', difficulty: 1, category: 'clothing' },
            
            // Level 2 - 4 letter words
            { word: 'BIRD', hint: 'Flying animal with feathers', difficulty: 2, category: 'animals' },
            { word: 'TREE', hint: 'Tall plant with leaves', difficulty: 2, category: 'nature' },
            { word: 'BOOK', hint: 'Pages with stories to read', difficulty: 2, category: 'objects' },
            { word: 'CAKE', hint: 'Sweet dessert for birthdays', difficulty: 2, category: 'food' },
            { word: 'FISH', hint: 'Swims in water', difficulty: 2, category: 'animals' },
            
            // Level 3 - 5 letter words
            { word: 'HOUSE', hint: 'Where people live', difficulty: 3, category: 'places' },
            { word: 'APPLE', hint: 'Red or green fruit', difficulty: 3, category: 'food' },
            { word: 'HORSE', hint: 'Large animal you can ride', difficulty: 3, category: 'animals' },
            { word: 'OCEAN', hint: 'Large body of water', difficulty: 3, category: 'nature' },
            { word: 'MUSIC', hint: 'Sounds that make songs', difficulty: 3, category: 'entertainment' },
            
            // Level 4 - 6 letter words
            { word: 'GARDEN', hint: 'Place where flowers grow', difficulty: 4, category: 'places' },
            { word: 'FRIEND', hint: 'Someone you like to play with', difficulty: 4, category: 'people' },
            { word: 'PENCIL', hint: 'Tool for writing and drawing', difficulty: 4, category: 'objects' },
            { word: 'BANANA', hint: 'Yellow curved fruit', difficulty: 4, category: 'food' },
            { word: 'TIGER', hint: 'Big cat with stripes', difficulty: 4, category: 'animals' }
        ];
    }

    initializeWordBuilder(gameState) {
        // Get words for current level
        const levelWords = gameState.words.filter(w => w.difficulty === gameState.currentLevel);
        if (levelWords.length === 0) {
            this.showLevelComplete(gameState);
            return;
        }

        // Select random word
        const randomIndex = Math.floor(Math.random() * levelWords.length);
        gameState.currentWord = levelWords[randomIndex];
        gameState.targetWord = gameState.currentWord.word;
        gameState.builtWord = '';
        gameState.hintsUsed = 0;

        // Display target word
        this.displayTargetWord(gameState);
        this.updateWordBuilder(gameState);
        this.updateGameInfo(gameState);

        // Start the game
        this.startWordBuilderGameLoop(gameState);
    }

    displayTargetWord(gameState) {
        const targetWordElement = document.getElementById('targetWord');
        targetWordElement.innerHTML = '';
        
        // Show word with spaces between letters
        for (let i = 0; i < gameState.targetWord.length; i++) {
            const letterSpan = document.createElement('span');
            letterSpan.textContent = '_';
            letterSpan.className = 'letter-slot text-2xl font-bold text-blue-800 border-b-2 border-blue-400 w-8 h-8 flex items-center justify-center';
            letterSpan.dataset.position = i;
            targetWordElement.appendChild(letterSpan);
        }
    }

    updateWordBuilder(gameState) {
        const wordBuilderElement = document.getElementById('wordBuilder');
        wordBuilderElement.innerHTML = '';
        
        if (gameState.builtWord.length === 0) {
            wordBuilderElement.innerHTML = '<span class="text-gray-400" data-en="Drag letters here...">अक्षर यहाँ खींचें...</span>';
            return;
        }

        // Show built word with draggable letters
        for (let i = 0; i < gameState.builtWord.length; i++) {
            const letterSpan = document.createElement('span');
            letterSpan.textContent = gameState.builtWord[i];
            letterSpan.className = 'built-letter bg-blue-200 text-blue-800 px-3 py-2 rounded-lg font-bold text-xl cursor-move hover:bg-blue-300 transition-colors';
            letterSpan.dataset.position = i;
            letterSpan.draggable = true;
            wordBuilderElement.appendChild(letterSpan);
        }
    }

    updateGameInfo(gameState) {
        document.getElementById('currentLevel').textContent = gameState.currentLevel;
        document.getElementById('wordsCompleted').textContent = gameState.wordsCompleted;
        document.getElementById('gameScore').textContent = gameState.score;
        document.getElementById('timeLeft').textContent = gameState.timeLeft;
    }

    startWordBuilderGameLoop(gameState) {
        gameState.gameRunning = true;
        gameState.timeLeft = 60 + (gameState.currentLevel * 10); // More time for higher levels
        
        // Start game timer
        gameState.gameTimer = setInterval(() => {
            gameState.timeLeft--;
            document.getElementById('timeLeft').textContent = gameState.timeLeft;
            
            if (gameState.timeLeft <= 0) {
                this.endWordBuilderGame(gameState, 'timeout');
            }
        }, 1000);

        // Start letter spawning
        this.spawnFallingLetters(gameState);
    }

    spawnFallingLetters(gameState) {
        const spawnLetter = () => {
            if (!gameState.gameRunning) return;
            
            // Create falling letter
            const letter = this.createFallingLetter(gameState);
            gameState.fallingLetters.push(letter);
            
            // Schedule next letter spawn
            const spawnDelay = Math.max(1000 - (gameState.currentLevel * 100), 500);
            gameState.letterSpawnTimer = setTimeout(spawnLetter, spawnDelay);
        };

        spawnLetter();
    }

    createFallingLetter(gameState) {
        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const randomLetter = letters[Math.floor(Math.random() * letters.length)];
        
        const letterElement = document.createElement('div');
        letterElement.textContent = randomLetter;
        letterElement.className = 'falling-letter absolute bg-gradient-to-br from-yellow-400 to-orange-500 text-white font-bold text-2xl w-12 h-12 rounded-full flex items-center justify-center cursor-pointer shadow-lg hover:scale-110 transition-transform';
        letterElement.draggable = true;
        
        // Random horizontal position
        const areaWidth = document.getElementById('fallingLettersArea').offsetWidth;
        const leftPosition = Math.random() * (areaWidth - 48);
        letterElement.style.left = leftPosition + 'px';
        letterElement.style.top = '0px';
        
        document.getElementById('fallingLettersArea').appendChild(letterElement);
        
        // Animate falling
        const fallSpeed = 2 + (gameState.currentLevel * 0.5);
        let topPosition = 0;
        
        const fallInterval = setInterval(() => {
            if (!gameState.gameRunning) {
                clearInterval(fallInterval);
                return;
            }
            
            topPosition += fallSpeed;
            letterElement.style.top = topPosition + 'px';
            
            // Remove if reached bottom
            if (topPosition > 400) {
                clearInterval(fallInterval);
                letterElement.remove();
                const index = gameState.fallingLetters.indexOf(letterElement);
                if (index > -1) {
                    gameState.fallingLetters.splice(index, 1);
                }
            }
        }, 16);
        
        return letterElement;
    }

    setupWordBuilderEventListeners(gameContainer, gameState) {
        // Close button
        document.getElementById('closeWordBuilder').addEventListener('click', () => {
            this.endWordBuilderGame(gameState, 'manual');
            document.body.removeChild(gameContainer);
        });

        // Check word button
        document.getElementById('checkWord').addEventListener('click', () => {
            this.checkWord(gameState);
        });

        // Clear word button
        document.getElementById('clearWord').addEventListener('click', () => {
            this.clearWord(gameState);
        });

        // Hint button
        document.getElementById('hint').addEventListener('click', () => {
            this.showHint(gameState);
        });

        // Drag and drop for falling letters
        document.getElementById('fallingLettersArea').addEventListener('dragstart', (e) => {
            if (e.target.classList.contains('falling-letter')) {
                e.dataTransfer.setData('text/plain', e.target.textContent);
                e.target.style.opacity = '0.5';
            }
        });

        document.getElementById('wordBuilder').addEventListener('dragover', (e) => {
            e.preventDefault();
        });

        document.getElementById('wordBuilder').addEventListener('drop', (e) => {
            e.preventDefault();
            const letter = e.dataTransfer.getData('text/plain');
            this.addLetterToWord(gameState, letter);
        });

        // Drag and drop for built letters (reordering)
        document.getElementById('wordBuilder').addEventListener('dragstart', (e) => {
            if (e.target.classList.contains('built-letter')) {
                e.dataTransfer.setData('text/plain', e.target.textContent);
                e.dataTransfer.setData('text/position', e.target.dataset.position);
            }
        });

        document.getElementById('wordBuilder').addEventListener('dragover', (e) => {
            e.preventDefault();
        });

        document.getElementById('wordBuilder').addEventListener('drop', (e) => {
            e.preventDefault();
            const letter = e.dataTransfer.getData('text/plain');
            const position = e.dataTransfer.getData('text/position');
            this.reorderLetter(gameState, letter, position);
        });
    }

    addLetterToWord(gameState, letter) {
        if (gameState.builtWord.length < gameState.targetWord.length) {
            gameState.builtWord += letter;
            this.updateWordBuilder(gameState);
            this.updateCheckButton(gameState);
        }
    }

    reorderLetter(gameState, letter, oldPosition) {
        // Remove letter from old position
        gameState.builtWord = gameState.builtWord.slice(0, oldPosition) + gameState.builtWord.slice(oldPosition + 1);
        
        // Add letter to end
        gameState.builtWord += letter;
        this.updateWordBuilder(gameState);
        this.updateCheckButton(gameState);
    }

    updateCheckButton(gameState) {
        const checkButton = document.getElementById('checkWord');
        checkButton.disabled = gameState.builtWord.length === 0;
    }

    checkWord(gameState) {
        if (gameState.builtWord.toUpperCase() === gameState.targetWord) {
            // Correct word!
            this.handleCorrectWord(gameState);
        } else {
            // Wrong word
            this.handleWrongWord(gameState);
        }
    }

    handleCorrectWord(gameState) {
        gameState.wordsCompleted++;
        gameState.score += gameState.targetWord.length * 10 + (gameState.timeLeft * 2);
        
        this.showFeedback('correct', gameState);
        this.triggerHattoriReaction('correct_answer');
        
        // Update target word display
        this.updateTargetWordDisplay(gameState);
        
        setTimeout(() => {
            this.nextWord(gameState);
        }, 2000);
    }

    handleWrongWord(gameState) {
        this.showFeedback('wrong', gameState);
        this.triggerHattoriReaction('wrong_answer');
        
        // Clear the word after delay
        setTimeout(() => {
            this.clearWord(gameState);
        }, 1500);
    }

    updateTargetWordDisplay(gameState) {
        const targetWordElement = document.getElementById('targetWord');
        const letterSlots = targetWordElement.querySelectorAll('.letter-slot');
        
        for (let i = 0; i < gameState.builtWord.length; i++) {
            if (letterSlots[i]) {
                letterSlots[i].textContent = gameState.builtWord[i];
                letterSlots[i].classList.add('text-green-600');
            }
        }
    }

    nextWord(gameState) {
        // Check if level is complete
        const levelWords = gameState.words.filter(w => w.difficulty === gameState.currentLevel);
        const completedWords = gameState.wordsCompleted;
        
        if (completedWords >= levelWords.length) {
            this.showLevelComplete(gameState);
        } else {
            // Next word in same level
            this.initializeWordBuilder(gameState);
        }
    }

    showLevelComplete(gameState) {
        gameState.gameRunning = false;
        clearInterval(gameState.gameTimer);
        clearTimeout(gameState.letterSpawnTimer);
        
        const feedback = document.getElementById('feedback');
        feedback.textContent = this.currentLanguage === 'en' 
            ? `🎊 Level ${gameState.currentLevel} Complete! Well done!` 
            : `🎊 स्तर ${gameState.currentLevel} पूरा! बहुत बढ़िया!`;
        feedback.className = 'mt-4 text-center font-bold text-lg text-purple-600';
        feedback.classList.remove('hidden');
        
        // Show next level button
        const nextLevelBtn = document.createElement('button');
        nextLevelBtn.textContent = this.currentLanguage === 'en' ? 'Next Level' : 'अगला स्तर';
        nextLevelBtn.className = 'bg-green-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-600 transition-colors mt-4';
        nextLevelBtn.addEventListener('click', () => {
            gameState.currentLevel++;
            gameState.wordsCompleted = 0;
            this.initializeWordBuilder(gameState);
            feedback.classList.add('hidden');
            nextLevelBtn.remove();
        });
        
        document.querySelector('.bg-gradient-to-br.from-green-100.to-blue-100').appendChild(nextLevelBtn);
        
        this.triggerHattoriReaction('level_complete');
    }

    clearWord(gameState) {
        gameState.builtWord = '';
        this.updateWordBuilder(gameState);
        this.updateCheckButton(gameState);
        this.hideFeedback();
    }

    showHint(gameState) {
        if (gameState.hintsUsed < 2) {
            gameState.hintsUsed++;
            const hintDisplay = document.getElementById('hintDisplay');
            const hintText = document.getElementById('hintText');
            
            hintText.textContent = gameState.currentWord.hint;
            hintDisplay.classList.remove('hidden');
            
            this.triggerHattoriReaction('hint');
        }
    }

    showFeedback(type, gameState) {
        const feedback = document.getElementById('feedback');
        feedback.classList.remove('hidden');
        
        if (type === 'correct') {
            feedback.textContent = this.currentLanguage === 'en' ? '🎉 Correct! Great job!' : '🎉 सही! बहुत बढ़िया!';
            feedback.className = 'mt-4 text-center font-bold text-lg text-green-600';
        } else if (type === 'wrong') {
            feedback.textContent = this.currentLanguage === 'en' ? '❌ Try again! You can do it!' : '❌ फिर से कोशिश करें! आप कर सकते हैं!';
            feedback.className = 'mt-4 text-center font-bold text-lg text-red-600';
        }
    }

    hideFeedback() {
        const feedback = document.getElementById('feedback');
        feedback.classList.add('hidden');
    }

    endWordBuilderGame(gameState, reason) {
        gameState.gameRunning = false;
        clearInterval(gameState.gameTimer);
        clearTimeout(gameState.letterSpawnTimer);
        
        // Clear all falling letters
        gameState.fallingLetters.forEach(letter => letter.remove());
        gameState.fallingLetters = [];
        
        if (reason === 'timeout') {
            this.showFeedback('timeout', gameState);
        }
    }

    startWordHuntGame() {
        alert(this.currentLanguage === 'en' ? 'Word Hunt game coming soon!' : 'शब्द खोज खेल जल्द आ रहा है!');
    }

    startMemoryMasterGame() {
        alert(this.currentLanguage === 'en' ? 'Memory Master game coming soon!' : 'स्मृति मास्टर खेल जल्द आ रहा है!');
    }
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    window.app = new EduPlayApp();
});

// Add some sample achievements for demonstration
setTimeout(() => {
    if (window.app) {
        window.app.addAchievement({
            icon: '🌟',
            title: {
                en: 'Welcome to EduPlay!',
                hi: 'EduPlay में आपका स्वागत है!'
            },
            description: {
                en: 'You started your learning journey!',
                hi: 'आपने अपनी सीखने की यात्रा शुरू की!'
            }
        });
    }
}, 2000);
