document.addEventListener('DOMContentLoaded', () => {
    const playerCards = document.querySelectorAll('.player-card');
    
    // Add hover effect with slight rotation
    playerCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) rotate(1deg)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) rotate(0deg)';
        });
        
        // Click to expand effect
        card.addEventListener('click', () => {
            // Remove expanded class from all cards
            playerCards.forEach(c => {
                c.classList.remove('expanded');
                c.style.gridColumn = '';
            });
            
            // Toggle expanded state
            if (!card.classList.contains('expanded')) {
                card.classList.add('expanded');
                // Scroll to card
                card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    });
    
    // Parallax effect on scroll
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('header');
        if (parallax) {
            const speed = scrolled * 0.5;
            parallax.style.transform = `translateY(${speed}px)`;
        }
    });
    
    // Stats counter animation
    const animateStats = () => {
        const stats = document.querySelectorAll('.stat-value');
        
        stats.forEach(stat => {
            const target = parseFloat(stat.textContent);
            const isDecimal = stat.textContent.includes('.');
            let current = 0;
            const increment = target / 50;
            const duration = 1500;
            const stepTime = duration / 50;
            
            const counter = setInterval(() => {
                current += increment;
                if (current >= target) {
                    stat.textContent = isDecimal ? target.toFixed(1) : Math.floor(target);
                    clearInterval(counter);
                } else {
                    stat.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
                }
            }, stepTime);
        });
    };
    
    // Trigger stats animation when cards are in view
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
                statsObserver.disconnect();
            }
        });
    }, observerOptions);
    
    const firstCard = document.querySelector('.player-card');
    if (firstCard) {
        statsObserver.observe(firstCard);
    }
    
    // Add ripple effect on click
    playerCards.forEach(card => {
        card.addEventListener('click', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: absolute;
                width: 20px;
                height: 20px;
                background: rgba(245, 158, 11, 0.6);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
                left: ${x - 10}px;
                top: ${y - 10}px;
            `;
            
            card.style.position = 'relative';
            card.style.overflow = 'hidden';
            card.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // Add ripple animation keyframes dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(20);
                opacity: 0;
            }
        }
        
        .player-card.expanded {
            grid-column: 1 / -1;
            max-width: 800px;
            margin: 0 auto;
        }
        
        .player-card.expanded .player-image {
            height: 400px;
        }
    `;
    document.head.appendChild(style);
    
    // Smooth scroll for any anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});
