// Netflix Theme Portfolio - Anuj DM
// Enhanced Cinematic Effects

// ==================== CINEMATIC LOADER + PAGE TRANSITION ====================
window.addEventListener('load', function() {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) loader.classList.add('hidden');
    }, 2000);
    // Page fade-in
    setTimeout(() => {
        const pt = document.querySelector('.page-transition');
        if (pt) pt.classList.add('done');
    }, 300);
});



// ==================== HAMBURGER MENU ====================
(function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    if (!hamburger || !navLinks) return;
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });
})();

// ==================== SCROLL: Progress bar + Navbar + Back-to-top ====================
window.addEventListener('scroll', function() {
    const scrollProgress = document.getElementById('scrollProgress');
    if (scrollProgress) {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = windowHeight > 0 ? (window.scrollY / windowHeight) : 0;
        scrollProgress.style.transform = `scaleX(${scrolled})`;
    }
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        navbar.classList.toggle('scrolled', window.scrollY > 100);
    }
    const btt = document.querySelector('.back-to-top');
    if (btt) {
        btt.classList.toggle('visible', window.scrollY > 400);
    }
});

// Back to top click
(function() {
    const btt = document.querySelector('.back-to-top');
    if (btt) btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

// ==================== PARALLAX DEPTH LAYERS ====================
const hero = document.querySelector('.hero');
if (hero) {
    document.addEventListener('mousemove', (e) => {
        const layers = document.querySelectorAll('.parallax-layer');
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        layers.forEach((layer, index) => {
            const speed = (index + 1) * 10;
            layer.style.transform = `translate(${(x - 0.5) * speed}px, ${(y - 0.5) * speed}px)`;
        });
    });
}

// ==================== CERTIFICATE MODAL ====================
const certImages = [
    'images/1-800549af-7f01-4298-87d3-6cfd0c6c1317.jpg',
    'images/anuj-dm-3d51f6b2-e61c-4915-b4f9-0e24c8084e2e-certificate.jpg',
    'images/anuj-dm-a8cb24fd-8176-4af7-bf3b-77c715354000-certificate (1).jpg',
    'images/UC-1d1902c0-cde0-48bf-9a6c-017805e86f05 (1).jpg',
    'images/UC-4d5040f7-2673-4808-a48b-7dd9c909a8fd (1).jpg',
    'images/ANUJ+D+M_152118534-images-0.jpg'
];

function openModal(index) {
    const modal = document.getElementById('certModal');
    const modalImg = document.getElementById('modalImage');
    if (!modal || !modalImg) return;
    modal.classList.add('show');
    modalImg.src = certImages[index];
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('certModal');
    if (!modal) return;
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') { closeModal(); closeSuccess(); }
});

// ==================== TOAST NOTIFICATION SYSTEM ====================
function showToast(message, type = 'success') {
    const container = document.querySelector('.toast-container');
    if (!container) return;
    const icons = { success: '\u2713', error: '\u2717', info: '\u2139' };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span>${icons[type] || ''}</span> ${message}`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3500);
}

// ==================== CONTACT FORM (with toast) ====================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, message })
            });
            const data = await response.json();
            if (response.ok) {
                showToast('Message sent successfully!', 'success');
                this.reset();
            } else {
                showToast(data.error || 'Failed to send message', 'error');
            }
        } catch (error) {
            showToast('Server not reachable. Try again later.', 'error');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    });
}

function closeSuccess() {
    const modal = document.getElementById('successModal');
    if (modal) modal.classList.remove('show');
}

// ==================== COUNT-UP ANIMATION ====================
function animateCountUp() {
    document.querySelectorAll('.count-up').forEach(el => {
        const target = el.getAttribute('data-target');
        // If target contains non-numeric chars (like "BCA", "KJU"), just set text
        if (isNaN(parseInt(target))) { el.textContent = target; return; }
        const num = parseInt(target);
        const suffix = target.replace(/[0-9]/g, '');
        let current = 0;
        const step = Math.max(1, Math.floor(num / 40));
        const timer = setInterval(() => {
            current += step;
            if (current >= num) { current = num; clearInterval(timer); }
            el.textContent = current + suffix;
        }, 30);
    });
}

// Observe count-up elements
(function() {
    const counters = document.querySelectorAll('.count-up');
    if (!counters.length) return;
    let counted = false;
    const obs = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !counted) {
            counted = true;
            animateCountUp();
        }
    }, { threshold: 0.3 });
    obs.observe(counters[0]);
})();

// ==================== 3D TILT EFFECT ====================
(function() {
    if (window.innerWidth < 769) return;
    document.querySelectorAll('.tilt-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-5px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
})();

// ==================== TYPING ANIMATION ====================
function typeWriter(elementId, texts, speed = 80, pause = 2000) {
    const el = document.getElementById(elementId);
    if (!el) return;
    let textIdx = 0, charIdx = 0, deleting = false;

    // Add cursor
    let cursor = el.querySelector('.typing-cursor');
    if (!cursor) {
        cursor = document.createElement('span');
        cursor.className = 'typing-cursor';
        el.appendChild(cursor);
    }

    function type() {
        const current = texts[textIdx];
        if (!deleting) {
            el.childNodes[0].textContent = current.substring(0, charIdx + 1);
            charIdx++;
            if (charIdx === current.length) {
                setTimeout(() => { deleting = true; type(); }, pause);
                return;
            }
        } else {
            el.childNodes[0].textContent = current.substring(0, charIdx - 1);
            charIdx--;
            if (charIdx === 0) {
                deleting = false;
                textIdx = (textIdx + 1) % texts.length;
            }
        }
        setTimeout(type, deleting ? speed / 2 : speed);
    }

    // Ensure there's a text node
    if (!el.childNodes[0] || el.childNodes[0].nodeType !== 3) {
        el.insertBefore(document.createTextNode(''), el.firstChild);
    }
    el.childNodes[0].textContent = '';
    type();
}

// ==================== PARTICLE BACKGROUND ====================
function initParticles(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h, particles = [];

    function resize() {
        w = canvas.width = canvas.parentElement.offsetWidth;
        h = canvas.height = canvas.parentElement.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 60; i++) {
        particles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: Math.random() * 2 + 0.5,
            dx: (Math.random() - 0.5) * 0.5,
            dy: (Math.random() - 0.5) * 0.5,
            alpha: Math.random() * 0.5 + 0.1
        });
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(229, 9, 20, ${p.alpha})`;
            ctx.fill();
            p.x += p.dx;
            p.y += p.dy;
            if (p.x < 0 || p.x > w) p.dx *= -1;
            if (p.y < 0 || p.y > h) p.dy *= -1;
        });

        // Draw connections
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(229, 9, 20, ${0.08 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(draw);
    }
    draw();
}

// ==================== VIDEO HOVER AUTOPLAY ====================
(function() {
    document.querySelectorAll('.project-card').forEach(card => {
        const video = card.querySelector('video');
        if (!video) return;
        const overlay = card.querySelector('.play-overlay');
        card.addEventListener('mouseenter', () => {
            // Only hover-preview if user hasn't clicked play (overlay still visible)
            if (overlay && !overlay.classList.contains('hidden')) {
                video.muted = true;
                video.play().catch(() => {});
                video.dataset.hoverPlay = '1';
            }
        });
        card.addEventListener('mouseleave', () => {
            // Only reset if it was a hover preview, not user-initiated play
            if (video.dataset.hoverPlay === '1') {
                video.pause();
                video.currentTime = 0;
                delete video.dataset.hoverPlay;
            }
        });
    });
})();

// ==================== SMOOTH SCROLLING ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// ==================== PAGE LINK TRANSITIONS ====================
(function() {
    document.querySelectorAll('a').forEach(link => {
        const href = link.getAttribute('href');
        if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto')) return;
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pt = document.querySelector('.page-transition');
            if (pt) {
                pt.classList.remove('done');
                setTimeout(() => { window.location.href = href; }, 400);
            } else {
                window.location.href = href;
            }
        });
    });
})();

console.log('%c\uD83C\uDFAC ANUJ DM - Filmmaker Portfolio', 'font-size: 20px; font-weight: bold; color: #E50914;');
console.log('%cNetflix Theme | Enhanced Edition', 'color: #808080;');
