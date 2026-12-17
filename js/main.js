// Enqodex - AI Automation & Process Intelligence
// Living website with futuristic AI flow animations

// ============================================
// Particle System for Futuristic Background
// ============================================
function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    
    const particleCount = 60;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 4 + 2;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 20;
        const xPos = Math.random() * 100;
        
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = xPos + '%';
        particle.style.animationDuration = duration + 's';
        particle.style.animationDelay = delay + 's';
        
        const colors = ['#4a9eff', '#7cb87c', '#ffffff'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        container.appendChild(particle);
    }
}

// ============================================
// Flow Particles for AI Flow Visualization
// ============================================
function createFlowParticles() {
    const container = document.getElementById('flowParticles');
    if (!container) return;
    
    const particleCount = 14;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'flow-particle';
        
        const duration = Math.random() * 3 + 2;
        const delay = Math.random() * 5;
        
        particle.style.animationDuration = duration + 's';
        particle.style.animationDelay = delay + 's';
        
        const colors = ['#4a9eff', '#7cb87c'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        container.appendChild(particle);
    }
}

// ============================================
// Initialize all animations
// ============================================
createParticles();
createFlowParticles();

// ============================================
// Share Button Functionality
// ============================================
function toggleShare() {
    const btn = event.target.closest('.share-btn');
    const originalText = btn.innerHTML;
    
    btn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 2L11 13"/>
            <path d="M22 2l-7 20-4-9-9-4 20-7z"/>
        </svg>
    `;
    
    setTimeout(() => {
        btn.innerHTML = originalText;
    }, 2000);
}

// ============================================
// Smooth Scroll to Ideas Section
// ============================================
function scrollToIdeas() {
    const ideasSection = document.getElementById('ideas');
    if (ideasSection) {
        ideasSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ============================================
// Submit Idea Form
// ============================================
function submitIdea(event) {
    event.preventDefault();
    
    const ideaText = document.getElementById('idea').value.trim();
    
    if (!ideaText) {
        alert('Please enter your AI idea before submitting.');
        return;
    }
    
    alert('✓ Thank you for your AI idea! We will get back to you soon.');
    
    event.target.reset();
}

// ============================================
// Language Toggle
// ============================================
const languageToggle = document.getElementById('language-toggle');
if (languageToggle) {
    let currentLang = 'NL';
    languageToggle.addEventListener('click', () => {
        currentLang = currentLang === 'NL' ? 'EN' : 'NL';
        languageToggle.textContent = currentLang === 'NL' ? 'NL | EN' : 'EN | NL';
        alert(`Language switched to ${currentLang === 'NL' ? 'Dutch' : 'English'}`);
    });
}

// ============================================
// Smooth Scrolling for Anchor Links
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ============================================
// Scroll-Triggered Animations
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card, .detailed-item, .step, .flow-node').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});

// ============================================
// Animated Stats Counter
// ============================================
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const text = stat.textContent;
        const isNumeric = !isNaN(text.replace(/[^0-9]/g, ''));
        
        if (isNumeric) {
            const numericValue = parseInt(text.replace(/[^0-9]/g, ''));
            const suffix = text.replace(/[0-9]/g, '');
            let current = 0;
            const increment = numericValue / 100;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= numericValue) {
                    current = numericValue;
                    clearInterval(timer);
                }
                stat.textContent = Math.floor(current) + suffix;
            }, 20);
        }
    });
}

const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateStats();
            heroObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroSection = document.querySelector('.hero');
if (heroSection) {
    heroObserver.observe(heroSection);
}

// ============================================
// Form Validation Enhancement
// ============================================
const ideaInput = document.getElementById('idea');
if (ideaInput) {
    ideaInput.addEventListener('input', () => {
        const submitBtn = document.querySelector('.submit-btn');
        if (submitBtn) {
            submitBtn.disabled = !ideaInput.value.trim();
        }
    });
}

// ============================================
// Cursor Glow Effect
// ============================================
document.addEventListener('mousemove', (e) => {
    const glow = document.createElement('div');
    glow.style.cssText = `
        position: fixed;
        width: 200px;
        height: 200px;
        background: radial-gradient(circle, rgba(74, 158, 255, 0.1) 0%, transparent 70%);
        border-radius: 50%;
        pointer-events: none;
        left: ${e.clientX - 100}px;
        top: ${e.clientY - 100}px;
        z-index: 9999;
        animation: fadeOut 0.5s forwards;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(glow);
    
    setTimeout(() => glow.remove(), 500);
});

// ============================================
// Live Status Indicator
// ============================================
function createLiveStatus() {
    const nav = document.querySelector('.main-nav');
    if (!nav) return;
    
    const statusIndicator = document.createElement('div');
    statusIndicator.style.cssText = `
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.4rem 0.8rem;
        background: rgba(74, 158, 255, 0.1);
        border: 1px solid var(--dj-accent-blue);
        border-radius: 50px;
        font-size: 0.8rem;
        color: var(--dj-accent-blue);
    `;
    
    statusIndicator.innerHTML = `
        <span style="width: 8px; height: 8px; background: #4a9eff; border-radius: 50%; animation: statusPulse 1.5s ease-in-out infinite;"></span>
        AI Processing
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes statusPulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.5; transform: scale(0.8); }
        }
    `;
    document.head.appendChild(style);
    
    nav.appendChild(statusIndicator);
}

createLiveStatus();

// ============================================
// Keyboard Shortcuts
// ============================================
document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== document.getElementById('idea')) {
        e.preventDefault();
        document.getElementById('idea')?.focus();
    }
    
    if (e.key.toLowerCase() === 'h' && window.location.pathname.endsWith('index.html')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

// ============================================
// Page Load Animation
// ============================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ============================================
// Live Flow Metrics + Stage Activity
// ============================================
function createFlowLive() {
    const latency = document.getElementById('metricLatency');
    if (!latency) return;

    const throughput = document.getElementById('metricTokens');
    const confidence = document.getElementById('metricConfidence');
    const requests = document.getElementById('metricRequests');
    const nodes = Array.from(document.querySelectorAll('.flow-node'));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let total = 1284;
    let index = 0;

    const rand = (min, max) => min + Math.random() * (max - min);

    const tick = () => {
        latency.textContent = Math.round(rand(120, 260)) + ' ms';
        if (throughput) throughput.textContent = Math.round(rand(1200, 4800)).toLocaleString();
        if (confidence) confidence.textContent = rand(92, 99).toFixed(1) + ' %';
        total += Math.round(rand(4, 18));
        if (requests) requests.textContent = total.toLocaleString();
    };

    tick();

    if (reduceMotion) {
        const status = document.getElementById('flowStatusText');
        if (status) status.textContent = 'Static preview';
        return;
    }

    setInterval(() => {
        if (document.hidden) return;
        tick();

        if (nodes.length) {
            nodes[index].classList.add('is-active');
            setTimeout(() => nodes[index].classList.remove('is-active'), 900);
            index = (index + 1) % nodes.length;
        }
    }, 2400);
}

createFlowLive();

console.log('Enqodex AI Website Loaded with AI Flow Animations');
