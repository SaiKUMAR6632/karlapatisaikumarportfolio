// ── CUSTOM CURSOR ──
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');
let mouseX = 0, mouseY = 0, outlineX = 0, outlineY = 0;

if (cursorDot && cursorOutline) {
    window.addEventListener('mousemove', e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top  = mouseY + 'px';
    });
    (function animateCursor() {
        outlineX += (mouseX - outlineX) * 0.12;
        outlineY += (mouseY - outlineY) * 0.12;
        cursorOutline.style.left = outlineX + 'px';
        cursorOutline.style.top  = outlineY + 'px';
        requestAnimationFrame(animateCursor);
    })();
}

// ── PARTICLES ──
const canvas = document.getElementById('particles-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    class Particle {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size   = Math.random() * 1.5 + 0.3;
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.speedY = (Math.random() - 0.5) * 0.3;
            this.opacity = Math.random() * 0.4 + 0.05;
            this.color   = Math.random() > 0.5 ? '56,189,248' : '167,139,250';
        }
        update() {
            this.x += this.speedX; this.y += this.speedY;
            if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
            ctx.fill();
        }
    }
    for (let i = 0; i < 120; i++) particles.push(new Particle());
    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx*dx + dy*dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(56,189,248,${0.04*(1-dist/120)})`;
                    ctx.lineWidth = 0.5; ctx.stroke();
                }
            }
        }
    }
    (function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        drawConnections();
        requestAnimationFrame(animateParticles);
    })();
}

// ── HEADER STICKY ──
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('sticky', window.scrollY > 80);
});

// ── MOBILE MENU ──
const menuIcon = document.getElementById('menu-icon');
const navbar   = document.querySelector('.navbar');
if (menuIcon && navbar) {
    menuIcon.addEventListener('click', () => {
        menuIcon.classList.toggle('bx-x');
        navbar.classList.toggle('active');
    });
    document.addEventListener('click', e => {
        if (!header?.contains(e.target) && navbar.classList.contains('active')) {
            menuIcon.classList.remove('bx-x');
            navbar.classList.remove('active');
        }
    });
}

// ── ACTIVE NAV ──
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => { if (window.scrollY >= sec.offsetTop - 200) current = sec.id; });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
});

// ── SCROLL REVEAL ──
const srEls = document.querySelectorAll('.services-box,.portfolio-card,.contact-item,.cert-card,.stat-item,.about-text');
const srObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('sr-visible'); srObserver.unobserve(entry.target); }
    });
}, { threshold: 0.1 });
srEls.forEach(el => { el.classList.add('sr-hidden'); srObserver.observe(el); });

// ── COUNTER ──
const counters = document.querySelectorAll('.stat-num');
const cObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-target'));
            const start = performance.now();
            (function update(now) {
                const p = Math.min((now - start) / 1800, 1);
                el.textContent = Math.floor((1 - Math.pow(1-p,3)) * target);
                if (p < 1) requestAnimationFrame(update); else el.textContent = target;
            })(performance.now());
            cObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });
counters.forEach(c => cObserver.observe(c));

// ── TYPED.JS ──
if (typeof Typed !== 'undefined') {
    new Typed('.multiple-text', {
        strings: ['Agentic AI Systems','Full Stack .NET Apps','GenAI Integrations','n8n Automations','React & Angular UIs','Azure Cloud Services'],
        typeSpeed: 70, backSpeed: 50, backDelay: 1800, loop: true, smartBackspace: true
    });
}

// ── TILT ──
document.querySelectorAll('.portfolio-card,.services-box').forEach(card => {
    card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const rx = ((e.clientY - r.top  - r.height/2) / (r.height/2)) * -4;
        const ry = ((e.clientX - r.left - r.width/2)  / (r.width/2))  *  4;
        card.style.transform  = `translateY(-6px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        card.style.transition = 'transform 0.1s ease';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform  = 'translateY(0) rotateX(0) rotateY(0)';
        card.style.transition = 'transform 0.4s cubic-bezier(0.16,1,0.3,1)';
    });
});

// ── CURSOR TRAIL ──
const homeSection = document.querySelector('.home');
if (homeSection) {
    homeSection.addEventListener('mousemove', e => {
        const g = document.createElement('div');
        g.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:6px;height:6px;border-radius:50%;background:rgba(56,189,248,0.6);pointer-events:none;z-index:3;transform:translate(-50%,-50%);animation:trailFade 0.6s forwards;`;
        document.body.appendChild(g);
        setTimeout(() => g.remove(), 600);
    });
}
const trailStyle = document.createElement('style');
trailStyle.textContent = `@keyframes trailFade{to{opacity:0;transform:translate(-50%,-50%) scale(0)}} @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`;
document.head.appendChild(trailStyle);

// ── SMOOTH SCROLL ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
        const t = document.querySelector(this.getAttribute('href'));
        if (t) { e.preventDefault(); t.scrollIntoView({ behavior:'smooth' }); }
        if (navbar?.classList.contains('active')) { menuIcon?.classList.remove('bx-x'); navbar.classList.remove('active'); }
    });
});

// ── FLOATING LABELS ──
document.querySelectorAll('.form-group input, .form-group textarea').forEach(field => {
    field.addEventListener('input', function() {
        const label = this.parentElement?.querySelector('label');
        if (!label) return;
        if (this.value.trim()) { label.style.cssText = 'top:0.6rem;font-size:1.1rem;color:#38bdf8'; }
        else                   { label.style.cssText = 'top:1.7rem;font-size:1.4rem;color:#7a8ba8'; }
    });
});

// ── REVEAL INITIAL ──
document.querySelectorAll('.reveal-up,.reveal-right').forEach(el => el.style.opacity = '1');

// ============================================================
// ✅ WEB3FORMS — Zero CORS, works on localhost & GitHub Pages
// Setup: go to https://web3forms.com → Enter your email
//        → Get your free Access Key → paste below
// ============================================================
(function () {

    const WEB3FORMS_ACCESS_KEY = '7525025d-9fe9-4d5c-a9fa-81a1b58d2133'; // 👈 Replace this

    const form      = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const statusDiv = document.getElementById('formStatus');

    // Inject the key into the hidden input
    const keyInput = document.getElementById('w3f_key');
    if (keyInput) keyInput.value = WEB3FORMS_ACCESS_KEY;

    function showStatus(type, msg) {
        const cfg = {
            success: { bg:'rgba(34,197,94,0.1)',  border:'rgba(34,197,94,0.3)',  color:'#22c55e', icon:'bx-check-circle',  spin:false },
            error:   { bg:'rgba(239,68,68,0.1)',   border:'rgba(239,68,68,0.3)',  color:'#ef4444', icon:'bx-error-circle',  spin:false },
            loading: { bg:'rgba(56,189,248,0.08)', border:'rgba(56,189,248,0.25)',color:'#38bdf8', icon:'bx-loader-alt',    spin:true  }
        };
        const c = cfg[type];
        statusDiv.innerHTML = `
            <div style="display:flex;align-items:center;gap:1rem;background:${c.bg};border:1px solid ${c.border};
                        border-radius:1.2rem;padding:1.5rem 2rem;font-size:1.4rem;color:${c.color};transition:all .3s;">
                <i class='bx ${c.icon}' style="font-size:2rem;${c.spin?'animation:spin 1s linear infinite;':''}"></i>
                <span>${msg}</span>
            </div>`;
    }

    function resetBtn() {
        if (submitBtn) {
            submitBtn.innerHTML = `<span>Send Message</span><i class='bx bx-send'></i>`;
            submitBtn.disabled  = false;
            submitBtn.style.opacity = '1';
        }
    }

    function resetLabels() {
        document.querySelectorAll('.form-group label').forEach(l => {
            l.style.cssText = 'top:1.7rem;font-size:1.4rem;color:#7a8ba8';
        });
    }

    if (!form) return;

    form.addEventListener('submit', async function (e) {
        e.preventDefault();

        // ── Validate ──
        const name    = document.getElementById('fname')?.value.trim();
        const email   = document.getElementById('femail')?.value.trim();
        const subject = document.getElementById('fsubject')?.value.trim();
        const message = document.getElementById('fmessage')?.value.trim();

        if (!name || !email || !subject || !message) {
            showStatus('error', 'Please fill in all fields.');
            setTimeout(() => { statusDiv.innerHTML = ''; }, 4000);
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showStatus('error', 'Please enter a valid email address.');
            setTimeout(() => { statusDiv.innerHTML = ''; }, 4000);
            return;
        }

        // ── Loading state ──
        submitBtn.innerHTML = `<span>Sending...</span><i class='bx bx-loader-alt' style="animation:spin 1s linear infinite;"></i>`;
        submitBtn.disabled  = true;
        submitBtn.style.opacity = '0.75';
        showStatus('loading', 'Sending your message...');

        // ── Build payload ──
        const payload = {
            access_key: WEB3FORMS_ACCESS_KEY,
            subject:    'New Portfolio Message — Karlapati Sai Kumar',
            name:       name,
            email:      email,
            subject_line: subject,
            message:    message,
            botcheck:   ''
        };

        try {
            const res  = await fetch('https://api.web3forms.com/submit', {
                method:  'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body:    JSON.stringify(payload)
            });
            const data = await res.json();

            if (data.success) {
                showStatus('success', "Message sent! I'll get back to you within 24 hours.");
                form.reset();
                resetLabels();
                setTimeout(() => { statusDiv.innerHTML = ''; }, 7000);
            } else {
                throw new Error(data.message || 'Submission failed');
            }
        } catch (err) {
            console.error('Web3Forms error:', err);
            showStatus('error', 'Something went wrong. Email me directly at karlapatisaikumar7@gmail.com');
            setTimeout(() => { statusDiv.innerHTML = ''; }, 8000);
        } finally {
            resetBtn();
        }
    });

})();
