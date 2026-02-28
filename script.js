// Get all screens
const screens = {
    screen1: document.getElementById('screen1'),
    screen2: document.getElementById('screen2'),
    screen3: document.getElementById('screen3'),
    screen4: document.getElementById('screen4'),
    screen5: document.getElementById('screen5'),
    screen6: document.getElementById('screen6'),
    screen7: document.getElementById('screen7'),
    screen8: document.getElementById('screen8')
};

// Get elements
const giftBox = document.querySelector('.gift-box');
const heartBtn = document.getElementById('heartBtn');
const percentage = document.getElementById('percentage');
const progressFill = document.getElementById('progressFill');
const messageBars = document.querySelectorAll('.message-bar');
const envelope = document.getElementById('envelope');
const nextBtn = document.getElementById('nextBtn');
const bgMusic = document.getElementById('bgMusic');

let currentScreen = 1;
let revealedCount = 0;

// Function to switch screens
function showScreen(screenNumber) {
    // Hide all screens
    Object.values(screens).forEach(screen => {
        screen.classList.add('hidden');
    });
    
    // Show target screen
    screens[`screen${screenNumber}`].classList.remove('hidden');
    currentScreen = screenNumber;
}

// Screen 1: Gift Box Click
giftBox.addEventListener('click', () => {
    bgMusic.play();
    showScreen(2);
    
    // Auto advance to screen 3 after 3 seconds
    setTimeout(() => {
        showScreen(3);
    }, 3000);
});

// Screen 3: Heart Button Click
heartBtn.addEventListener('click', () => {
    showScreen(4);
    startCutenessMeter();
});

// Screen 4: Cuteness Meter Animation
function startCutenessMeter() {
    let count = 0;
    const targetValue = 120;
    
    const interval = setInterval(() => {
        count += 2;
        
        if (count > 100) {
            progressFill.style.width = '100%';
        } else {
            progressFill.style.width = count + '%';
        }
        
        percentage.textContent = count + '%';
        
        if (count >= targetValue) {
            clearInterval(interval);
            
            // Move to screen 5 after showing 120%
            setTimeout(() => {
                showScreen(5);
            }, 1500);
        }
    }, 30);
}

// Screen 5: Reveal Messages
messageBars.forEach((bar, index) => {
    bar.addEventListener('click', function() {
        if (!this.classList.contains('revealed')) {
            const message = this.getAttribute('data-message');
            this.textContent = message;
            this.classList.add('revealed');
            revealedCount++;
            
            // Create floating hearts
            createFloatingHeart(this);
            
            // When all messages are revealed, move to next screen
            if (revealedCount === messageBars.length) {
                setTimeout(() => {
                    showScreen(6);
                }, 2000);
            }
        }
    });
});

// Screen 6: Envelope Click
envelope.addEventListener('click', () => {
    showScreen(7);
});

// Screen 7: Next Button Click
nextBtn.addEventListener('click', () => {
    showScreen(8);
});

// Create floating heart animation
function createFloatingHeart(element) {
    const heart = document.createElement('div');
    heart.textContent = '💗';
    heart.style.position = 'fixed';
    heart.style.fontSize = '30px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9999';
    
    const rect = element.getBoundingClientRect();
    heart.style.left = rect.left + rect.width / 2 + 'px';
    heart.style.top = rect.top + 'px';
    
    document.body.appendChild(heart);
    
    // Animate
    let pos = 0;
    const animation = setInterval(() => {
        pos += 5;
        heart.style.top = (rect.top - pos) + 'px';
        heart.style.opacity = 1 - (pos / 200);
        
        if (pos >= 200) {
            clearInterval(animation);
            heart.remove();
        }
    }, 20);
}

// Add sparkle effect on mouse move for screens 2-8
document.addEventListener('mousemove', (e) => {
    if (currentScreen > 1) {
        // Create sparkle occasionally
        if (Math.random() > 0.9) {
            const sparkle = document.createElement('div');
            sparkle.textContent = '✨';
            sparkle.style.position = 'fixed';
            sparkle.style.left = e.clientX + 'px';
            sparkle.style.top = e.clientY + 'px';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.fontSize = '20px';
            sparkle.style.zIndex = '9999';
            sparkle.style.animation = 'sparkleAnimation 1s ease-out forwards';
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 1000);
        }
    }
});

// Add sparkle animation
const style = document.createElement('style');
style.textContent = `
    @keyframes sparkleAnimation {
        0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: scale(1.5) rotate(180deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Create continuous floating hearts on final screen
let heartInterval;

function startFinalHearts() {
    heartInterval = setInterval(() => {
        const heart = document.createElement('div');
        heart.textContent = '💗';
        heart.style.position = 'fixed';
        heart.style.fontSize = Math.random() * 20 + 20 + 'px';
        heart.style.left = Math.random() * window.innerWidth + 'px';
        heart.style.bottom = '-50px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '1';
        heart.style.opacity = '0.7';
        
        document.body.appendChild(heart);
        
        let pos = -50;
        const speed = Math.random() * 3 + 2;
        const drift = Math.random() * 100 - 50;
        
        const animation = setInterval(() => {
            pos += speed;
            const leftPos = parseFloat(heart.style.left) + (drift * 0.01);
            heart.style.bottom = pos + 'px';
            heart.style.left = leftPos + 'px';
            
            if (pos >= window.innerHeight + 50) {
                clearInterval(animation);
                heart.remove();
            }
        }, 30);
    }, 500);
}

// Observer to detect when screen 8 is shown
const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.target === screens.screen8 && !mutation.target.classList.contains('hidden')) {
            startFinalHearts();
        } else if (mutation.target === screens.screen8 && mutation.target.classList.contains('hidden')) {
            if (heartInterval) {
                clearInterval(heartInterval);
            }
        }
    });
});

observer.observe(screens.screen8, {
    attributes: true,
    attributeFilter: ['class']
});

// Keyboard navigation (optional)
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' && currentScreen < 8) {
        // Allow manual skip for testing
        // showScreen(currentScreen + 1);
    }
});