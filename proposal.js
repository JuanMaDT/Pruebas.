class ProposalPage {
    constructor() {
        this.btnYes = document.getElementById('btn-yes');
        this.btnNo = document.getElementById('btn-no');
        this.btnRethink = document.getElementById('btn-rethink');
        this.response = document.getElementById('response');
        this.responseYes = document.getElementById('response-yes');
        this.responseNo = document.getElementById('response-no');
        this.proposalCard = document.querySelector('.proposal-card');
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.createConfetti();
        this.setupMusic();
    }
    
    setupEventListeners() {
        this.btnYes.addEventListener('click', () => {
            this.handleYes();
        });
        
        this.btnNo.addEventListener('click', () => {
            this.handleNo();
        });
        
        this.btnRethink.addEventListener('click', () => {
            this.handleRethink();
        });
    }
    
    handleYes() {
        // Hide buttons
        this.btnYes.style.display = 'none';
        this.btnNo.style.display = 'none';
        
        // Show yes response
        this.responseYes.style.display = 'block';
        this.response.classList.add('show');
        
        // Create celebration effect
        this.createCelebration();
        
        // Add special effects
        this.addSpecialEffects();
        
        // Play success sound (simulated)
        this.playSuccessAnimation();
    }
    
    handleNo() {
        // Move the "No" button randomly
        const randomX = Math.random() * (window.innerWidth - 200);
        const randomY = Math.random() * (window.innerHeight - 100);
        
        this.btnNo.style.position = 'fixed';
        this.btnNo.style.left = randomX + 'px';
        this.btnNo.style.top = randomY + 'px';
        this.btnNo.style.zIndex = '1000';
        
        // Change button text
        const noTexts = [
            '¿Estás segura?',
            'Piénsalo más',
            '¿Realmente no?',
            'Dame otra oportunidad',
            'No digas que no',
            'Por favor...',
            '¿Segura segura?'
        ];
        
        const currentText = this.btnNo.textContent;
        const currentIndex = noTexts.indexOf(currentText);
        const nextIndex = currentIndex >= 0 && currentIndex < noTexts.length - 1 ? currentIndex + 1 : 0;
        
        this.btnNo.textContent = noTexts[nextIndex];
        
        // Make button smaller each time
        const currentScale = this.btnNo.style.transform ? parseFloat(this.btnNo.style.transform.replace('scale(', '').replace(')', '')) : 1;
        this.btnNo.style.transform = `scale(${Math.max(0.3, currentScale - 0.1)})`;
        
        // Add some humor
        if (currentScale <= 0.5) {
            this.btnNo.textContent = '¡No te rindas!';
            this.btnNo.style.fontSize = '0.8rem';
        }
    }
    
    handleRethink() {
        // Hide no response
        this.responseNo.style.display = 'none';
        this.response.classList.remove('show');
        
        // Show buttons again
        this.btnYes.style.display = 'inline-block';
        this.btnNo.style.display = 'inline-block';
        
        // Reset no button
        this.btnNo.style.position = 'static';
        this.btnNo.style.transform = 'scale(1)';
        this.btnNo.style.fontSize = '1.2rem';
        this.btnNo.textContent = 'No';
        this.btnNo.style.zIndex = 'auto';
    }
    
    createCelebration() {
        // Create multiple confetti bursts
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                this.createConfettiBurst();
            }, i * 200);
        }
        
        // Create floating hearts
        this.createFloatingHearts();
        
        // Change background to celebration mode
        this.celebrationMode();
    }
    
    createConfettiBurst() {
        const colors = ['#e91e63', '#f06292', '#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3'];
        const confettiCount = 50;
        
        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * window.innerWidth + 'px';
            confetti.style.top = Math.random() * window.innerHeight + 'px';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '9999';
            
            document.body.appendChild(confetti);
            
            // Animate confetti
            const duration = Math.random() * 3 + 2;
            const xMovement = (Math.random() - 0.5) * 200;
            const yMovement = Math.random() * -300 - 100;
            
            confetti.animate([
                { 
                    transform: 'translate(0, 0) rotate(0deg)',
                    opacity: 1
                },
                { 
                    transform: `translate(${xMovement}px, ${yMovement}px) rotate(${Math.random() * 360}deg)`,
                    opacity: 0
                }
            ], {
                duration: duration * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });
            
            // Remove confetti after animation
            setTimeout(() => {
                confetti.remove();
            }, duration * 1000);
        }
    }
    
    createFloatingHearts() {
        const heartEmojis = ['❤️', '💕', '💖', '💗', '💝', '💘', '💞'];
        
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
                heart.style.position = 'fixed';
                heart.style.fontSize = Math.random() * 20 + 20 + 'px';
                heart.style.left = Math.random() * window.innerWidth + 'px';
                heart.style.bottom = '-50px';
                heart.style.pointerEvents = 'none';
                heart.style.zIndex = '9998';
                
                document.body.appendChild(heart);
                
                // Animate floating up
                const duration = Math.random() * 3 + 4;
                const xMovement = (Math.random() - 0.5) * 100;
                
                heart.animate([
                    { 
                        transform: 'translateY(0) translateX(0) rotate(0deg)',
                        opacity: 1
                    },
                    { 
                        transform: `translateY(-${window.innerHeight + 100}px) translateX(${xMovement}px) rotate(${Math.random() * 360}deg)`,
                        opacity: 0
                    }
                ], {
                    duration: duration * 1000,
                    easing: 'ease-out'
                });
                
                // Remove heart after animation
                setTimeout(() => {
                    heart.remove();
                }, duration * 1000);
            }, i * 100);
        }
    }
    
    celebrationMode() {
        // Add pulsing effect to the card
        this.proposalCard.style.animation = 'celebrationPulse 2s ease-in-out infinite';
        
        // Create celebration CSS
        const style = document.createElement('style');
        style.textContent = `
            @keyframes celebrationPulse {
                0%, 100% { transform: scale(1); box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3); }
                50% { transform: scale(1.02); box-shadow: 0 25px 70px rgba(233, 30, 99, 0.4); }
            }
        `;
        document.head.appendChild(style);
    }
    
    addSpecialEffects() {
        // Create ring animation
        const ring = document.createElement('div');
        ring.innerHTML = '💍';
        ring.style.position = 'fixed';
        ring.style.fontSize = '100px';
        ring.style.top = '50%';
        ring.style.left = '50%';
        ring.style.transform = 'translate(-50%, -50%)';
        ring.style.pointerEvents = 'none';
        ring.style.zIndex = '9999';
        ring.style.animation = 'ringAppear 3s ease-out forwards';
        
        const ringStyle = document.createElement('style');
        ringStyle.textContent = `
            @keyframes ringAppear {
                0% { 
                    transform: translate(-50%, -50%) scale(0) rotate(0deg);
                    opacity: 0;
                }
                50% { 
                    transform: translate(-50%, -50%) scale(1.5) rotate(180deg);
                    opacity: 1;
                }
                100% { 
                    transform: translate(-50%, -50%) scale(1) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(ringStyle);
        
        document.body.appendChild(ring);
        
        // Remove ring after animation
        setTimeout(() => {
            ring.remove();
        }, 3000);
    }
    
    playSuccessAnimation() {
        // Create a success message
        const successMsg = document.createElement('div');
        successMsg.innerHTML = '¡FELICIDADES! 💑';
        successMsg.style.position = 'fixed';
        successMsg.style.top = '20%';
        successMsg.style.left = '50%';
        successMsg.style.transform = 'translateX(-50%)';
        successMsg.style.fontSize = '3rem';
        successMsg.style.fontWeight = 'bold';
        successMsg.style.color = '#e91e63';
        successMsg.style.textShadow = '2px 2px 4px rgba(0, 0, 0, 0.3)';
        successMsg.style.pointerEvents = 'none';
        successMsg.style.zIndex = '10000';
        successMsg.style.animation = 'successMessage 4s ease-out forwards';
        
        const successStyle = document.createElement('style');
        successStyle.textContent = `
            @keyframes successMessage {
                0% { 
                    transform: translateX(-50%) translateY(-100px);
                    opacity: 0;
                }
                20% { 
                    transform: translateX(-50%) translateY(0);
                    opacity: 1;
                }
                80% { 
                    transform: translateX(-50%) translateY(0);
                    opacity: 1;
                }
                100% { 
                    transform: translateX(-50%) translateY(-50px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(successStyle);
        
        document.body.appendChild(successMsg);
        
        // Remove success message after animation
        setTimeout(() => {
            successMsg.remove();
        }, 4000);
    }
    
    createConfetti() {
        // This method can be called for additional confetti effects
        // Currently used in handleYes()
    }
    
    setupMusic() {
        // Note: In a real implementation, you would add background music here
        // For now, we'll just create the structure
        console.log('Music setup ready - add romantic background music here');
    }
}

// Initialize the proposal page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ProposalPage();
});
