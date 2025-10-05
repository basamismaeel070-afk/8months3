// 8 Months Anniversary Digital Gift App
// A heartfelt interactive love letter with games and memories

class AnniversaryGift {
    constructor() {
        this.password = "Ameera"; // Change this password if needed
        this.letterText = `My Ameera, eight months feels like a beautiful dream that I never want to wake up from. Every day with you has been a gift, and I find myself falling deeper in love with you with each passing moment.

Your smile is the first thing I think about when I wake up and I am always so grateful to have such an amazing prenses in my life. In these 8 months I have realized that you are my whole world(not like I didn’t realize earlier but ofc by everyday passing I realize more and more). 
I remember our first time meeting when we started dating, D011 at 5pm we were there and I couldn’t believe my eyes, everything felt like a dream and it still does feel like a dream, everyday that I spend with you for me is extremely valuable.
You've taught me what it means to love unconditionally, to be patient, and to see the beauty in the little moments.

Thank you for being my partner, my best friend, and my greatest love. Here's to eight months of beautiful memories and to forever more with bombish aswell.❤️❤️❤️`;

        this.memories = [
            "Our first date at the coffee shop",
            "amazing piccccc", 
            "ECLATTTT",
            "your birthday"
        ];

        this.quizQuestions = [
            {
                question: "What was our first meeting ike?",
                options: ["Nervous but magical", "Perfect from start to finish", "A little awkward but sweet", "All of the above"],
                correct: 3
            },
            {
                question: "What makes me smile the most?",
                options: ["Your jokes", "Your laugh", "Your kindness", "All of the above"],
                correct: 3
            },
            {
                question: "What's my favorite thing about you?",
                options: ["Your eyes", "Your heart", "Everything", "Your smile"],
                correct: 2
            },
            {
                question: "How long have we been together?",
                options: ["6 months", "8 months", "1 year", "Forever(you better choose me)"],
                correct: 3
            },
            {
                question: "What do I love most about our relationship?",
                options: ["The time we spend together", "The comfort", "The growth", "All of it"],
                correct: 3
            }
        ];

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupAudio();
        this.startFallingHearts();
    }

    setupEventListeners() {
        // Password unlock
        const passwordInput = document.getElementById('passwordInput');
        const unlockBtn = document.getElementById('unlockBtn');
        const hint = document.getElementById('hint');

        const attemptUnlock = () => {
            const input = passwordInput.value.trim();
            if (input === this.password) {
                this.unlockGift();
            } else {
                this.showIncorrectPassword();
            }
        };

        unlockBtn.addEventListener('click', attemptUnlock);
        passwordInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                attemptUnlock();
            }
        });

        // Audio controls
        const muteBtn = document.getElementById('muteBtn');
        muteBtn.addEventListener('click', this.toggleAudio.bind(this));

        // Game buttons
        document.getElementById('memoryGameBtn').addEventListener('click', () => this.openMemoryGame());
        // Removed puzzle button
        document.getElementById('quizBtn').addEventListener('click', () => this.openQuiz());

        // Photo clicks
        document.querySelectorAll('.photo').forEach((photo, index) => {
            photo.addEventListener('click', () => this.showPhotoModal(index));
        });

        // Modal close buttons
        document.querySelectorAll('.close-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.target.closest('.modal').classList.add('hidden');
            });
        });

        // Download button
        document.getElementById('downloadBtn').addEventListener('click', this.downloadPoem.bind(this));
    }

    setupAudio() {
        this.backgroundMusic = document.getElementById('backgroundMusic');
        this.unlockSound = document.getElementById('unlockSound');
        this.successSound = document.getElementById('successSound');
        
        // Set default volume
        this.backgroundMusic.volume = 0.3;
        this.unlockSound.volume = 0.5;
        this.successSound.volume = 0.5;
        
        this.isMuted = false;

        // Music credit removed per user request
    }

    toggleAudio() {
        this.isMuted = !this.isMuted;
        const muteBtn = document.getElementById('muteBtn');
        
        if (this.isMuted) {
            this.backgroundMusic.pause();
            muteBtn.textContent = '🔇';
        } else {
            this.backgroundMusic.play().catch(() => {});
            muteBtn.textContent = '🔊';
        }
    }

    startFallingHearts() {
        // Create additional falling hearts
        setInterval(() => {
            if (document.getElementById('lockScreen').classList.contains('hidden')) return;
            
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = ['💖', '💕', '💗', '💝'][Math.floor(Math.random() * 4)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = (Math.random() * 3 + 5) + 's';
            
            document.querySelector('.falling-hearts').appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 8000);
        }, 2000);
    }

    // Spawn decorative falling images around the letter
    startFallingImages() {
        const container = document.getElementById('fallingImages');
        if (!container) return;
        
        setInterval(() => {
            // spawn multiple items for denser effect
            const spawnCount = 2;
            for (let i = 0; i < spawnCount; i++) {
                const img = document.createElement('img');
            img.src = 'assets/falling.png'; // replace with your image file
            img.alt = 'Falling decoration';
            img.className = 'falling-item';

                // randomize starting X across entire viewport width
                const containerWidth = window.innerWidth || container.clientWidth || 600;
                const x = (containerWidth * Math.random());
                img.style.left = x + 'px';
                img.style.top = (-40 - Math.random() * 60) + 'px';
                img.style.width = (28 + Math.random() * 22) + 'px';
                img.style.height = 'auto';
                img.style.animationDuration = (7 + Math.random() * 3) + 's';

                container.appendChild(img);
                setTimeout(() => img.remove(), 10000);
            }
        }, 1200);
    }

    showIncorrectPassword() {
        const lockContent = document.querySelector('.lock-content');
        const hint = document.getElementById('hint');
        
        lockContent.classList.add('shake');
        hint.classList.remove('hidden');
        
        setTimeout(() => {
            lockContent.classList.remove('shake');
        }, 500);
    }

    unlockGift() {
        const lockScreen = document.getElementById('lockScreen');
        const mainContent = document.getElementById('mainContent');
        
        // Play unlock sound
        if (!this.isMuted) {
            this.unlockSound.play().catch(() => {});
        }
        
        // Start background music
        if (!this.isMuted) {
            this.backgroundMusic.play().catch(() => {});
        }
        
        // Fade transition
        lockScreen.style.opacity = '0';
        setTimeout(() => {
            lockScreen.classList.add('hidden');
            mainContent.classList.remove('hidden');
            this.typeLetter();
            this.startFallingImages();
        }, 800);
    }

    typeLetter() {
        const letterElement = document.getElementById('letterText');
        const text = this.letterText;
        let index = 0;
        
        letterElement.innerHTML = '';
        
        const typeInterval = setInterval(() => {
            if (index < text.length) {
                letterElement.innerHTML += text[index];
                index++;
            } else {
                clearInterval(typeInterval);
                letterElement.innerHTML += '<span class="typing-cursor">|</span>';
            }
        }, 50);
    }

    openMemoryGame() {
        const modal = document.getElementById('memoryGameModal');
        modal.classList.remove('hidden');
        this.createMemoryGame();
    }

    createMemoryGame() {
        const board = document.getElementById('memoryGameBoard');
        const scoreElement = document.getElementById('memoryGameScore');
        
        // Create cards with emojis
        const emojis = ['💕', '💖', '💗', '💝', '💕', '💖', '💗', '💝'];
        const shuffledEmojis = this.shuffleArray([...emojis]);
        
        board.innerHTML = '';
        this.memoryGame = {
            cards: [],
            flippedCards: [],
            matches: 0,
            score: 0
        };
        
        shuffledEmojis.forEach((emoji, index) => {
            const card = document.createElement('div');
            card.className = 'memory-card';
            card.dataset.emoji = emoji;
            card.dataset.index = index;
            card.addEventListener('click', () => this.flipMemoryCard(card));
            board.appendChild(card);
            this.memoryGame.cards.push(card);
        });
        
        scoreElement.textContent = 'Matches: 0/4';
    }

    flipMemoryCard(card) {
        if (card.classList.contains('flipped') || this.memoryGame.flippedCards.length >= 2) return;
        
        card.classList.add('flipped');
        card.textContent = card.dataset.emoji;
        this.memoryGame.flippedCards.push(card);
        
        if (this.memoryGame.flippedCards.length === 2) {
            setTimeout(() => this.checkMemoryMatch(), 1000);
        }
    }

    checkMemoryMatch() {
        const [card1, card2] = this.memoryGame.flippedCards;
        
        if (card1.dataset.emoji === card2.dataset.emoji) {
            card1.classList.add('matched');
            card2.classList.add('matched');
            this.memoryGame.matches++;
            this.memoryGame.score++;
            
            if (!this.isMuted) {
                this.successSound.play().catch(() => {});
            }
            
            if (this.memoryGame.matches === 4) {
                setTimeout(() => {
                    alert('🎉 Perfect! You found all the love! 💕');
                    document.getElementById('memoryGameModal').classList.add('hidden');
                }, 500);
            }
        } else {
            setTimeout(() => {
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
                card1.textContent = '';
                card2.textContent = '';
            }, 1000);
        }
        
        this.memoryGame.flippedCards = [];
        document.getElementById('memoryGameScore').textContent = `Matches: ${this.memoryGame.matches}/4`;
    }

    // Puzzle game removed per user request

    openQuiz() {
        const modal = document.getElementById('quizModal');
        modal.classList.remove('hidden');
        this.createQuiz();
    }

    createQuiz() {
        const content = document.getElementById('quizContent');
        const scoreElement = document.getElementById('quizScore');
        
        this.quiz = {
            currentQuestion: 0,
            score: 0,
            answers: []
        };
        
        this.showQuizQuestion();
    }

    showQuizQuestion() {
        const content = document.getElementById('quizContent');
        const question = this.quizQuestions[this.quiz.currentQuestion];
        
        content.innerHTML = `
            <div class="quiz-question">
                <h4>Question ${this.quiz.currentQuestion + 1}/5</h4>
                <p>${question.question}</p>
                <div class="quiz-options">
                    ${question.options.map((option, index) => `
                        <div class="quiz-option" data-answer="${index}">
                            ${option}
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        
        // Add event listeners to options
        content.querySelectorAll('.quiz-option').forEach(option => {
            option.addEventListener('click', () => this.selectQuizAnswer(parseInt(option.dataset.answer)));
        });
        
        document.getElementById('quizScore').textContent = `Score: ${this.quiz.score}/5`;
    }

    selectQuizAnswer(answerIndex) {
        const question = this.quizQuestions[this.quiz.currentQuestion];
        this.quiz.answers.push(answerIndex);
        
        if (answerIndex === question.correct) {
            this.quiz.score++;
        }
        
        this.quiz.currentQuestion++;
        
        if (this.quiz.currentQuestion < this.quizQuestions.length) {
            setTimeout(() => this.showQuizQuestion(), 1000);
        } else {
            this.showQuizResults();
        }
    }

    showQuizResults() {
        const content = document.getElementById('quizContent');
        const score = this.quiz.score;
        
        let message = '';
        if (score === 5) {
            message = '💕 Perfect! just like my Ameera 💕';
        } else if (score >= 4) {
            message = '💖 So close! I love how much you remember. 💖';
        } else {
            message = '💕 Try again, you know better my love. 💕';
        }
        
        content.innerHTML = `
            <div class="quiz-question">
                <h4>Quiz Complete!</h4>
                <p>${message}</p>
                <p>You scored ${score}/5</p>
                <p>Here's a special message: "Every question about us has the same answer - love!"</p>
            </div>
        `;
        
        if (!this.isMuted && score >= 3) {
            this.successSound.play().catch(() => {});
        }
    }

    showPhotoModal(photoIndex) {
        const modal = document.getElementById('photoModal');
        const modalPhoto = document.getElementById('modalPhoto');
        const modalMemory = document.getElementById('modalMemory');
        
        const photo = document.querySelectorAll('.photo')[photoIndex];
        const img = photo.querySelector('img');
        const memory = photo.dataset.memory;
        
        modalPhoto.src = img.src;
        modalPhoto.alt = img.alt;
        modalMemory.textContent = memory;
        
        modal.classList.remove('hidden');
    }

    downloadPoem() {
        const poem = `8 Months of Love

My Ameera, eight months feels like a beautiful dream
That I never want to wake up from
Every day with you has been a gift
And I find myself falling deeper in love

Your smile is the first thing I think about
When I wake up and before I sleep
The way you laugh at my silly jokes
Makes my heart skip a beat

Thank you for being my partner
My best friend, and my greatest love
Here's to eight months of beautiful memories
And to forever more

With all my love,
Your devoted partner ❤️`;

        const blob = new Blob([poem], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = '8_months_of_love_poem.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new AnniversaryGift();
});

// Add some additional CSS animations via JavaScript
document.addEventListener('DOMContentLoaded', () => {
    // Add shake animation to CSS
    const style = document.createElement('style');
    style.textContent = `
        .shake {
            animation: shake 0.5s ease-in-out;
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(style);
});
