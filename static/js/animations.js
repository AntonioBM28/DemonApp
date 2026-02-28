/**
 * =============================================
 *  DEMON SLAYER EXPLORER — EPIC ANIMATIONS ENGINE
 *  Particles · Cursor Glow · 3D Tilt · Magnetic
 *  Staggered Reveal · Text Scramble · Counters
 *  Page Transitions · Parallax
 * =============================================
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ===================================================
       1. PARTICLE SYSTEM — Canvas ember / ash particles
       =================================================== */
    const particleCanvas = document.getElementById('particle-canvas');
    if (particleCanvas) {
        const ctx = particleCanvas.getContext('2d');
        let particles = [];
        const PARTICLE_COUNT = 60;
        const colors = [
            'rgba(225, 29, 72, 0.6)',   // crimson
            'rgba(251, 191, 36, 0.4)',   // gold
            'rgba(239, 68, 68, 0.35)',   // red
            'rgba(249, 115, 22, 0.3)',   // orange ember
            'rgba(168, 85, 247, 0.2)',   // purple
        ];

        function resizeCanvas() {
            particleCanvas.width = window.innerWidth;
            particleCanvas.height = window.innerHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        class Particle {
            constructor() { this.reset(true); }
            reset(initial = false) {
                this.x = Math.random() * particleCanvas.width;
                this.y = initial
                    ? Math.random() * particleCanvas.height
                    : particleCanvas.height + 10;
                this.size = Math.random() * 3 + 1;
                this.speedY = -(Math.random() * 0.8 + 0.2);
                this.speedX = (Math.random() - 0.5) * 0.4;
                this.opacity = Math.random() * 0.7 + 0.3;
                this.color = colors[Math.floor(Math.random() * colors.length)];
                this.wobble = Math.random() * Math.PI * 2;
                this.wobbleSpeed = Math.random() * 0.02 + 0.005;
                this.life = 0;
                this.maxLife = Math.random() * 400 + 200;
            }
            update() {
                this.wobble += this.wobbleSpeed;
                this.x += this.speedX + Math.sin(this.wobble) * 0.3;
                this.y += this.speedY;
                this.life++;
                if (this.life > this.maxLife * 0.8) {
                    this.opacity *= 0.97;
                }
                if (this.y < -20 || this.opacity < 0.01 || this.life > this.maxLife) {
                    this.reset();
                }
            }
            draw() {
                ctx.save();
                ctx.globalAlpha = this.opacity;
                ctx.fillStyle = this.color;
                ctx.shadowBlur = this.size * 4;
                ctx.shadowColor = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }

        for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

        function animateParticles() {
            ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
            particles.forEach(p => { p.update(); p.draw(); });
            requestAnimationFrame(animateParticles);
        }
        animateParticles();
    }

    /* ===================================================
       2. CURSOR GLOW TRAIL — Desktop only
       =================================================== */
    const cursorGlow = document.getElementById('cursor-glow');
    if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
        let mouseX = -100, mouseY = -100;
        let glowX = -100, glowY = -100;

        document.addEventListener('mousemove', e => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function updateGlow() {
            glowX += (mouseX - glowX) * 0.15;
            glowY += (mouseY - glowY) * 0.15;
            cursorGlow.style.transform = `translate(${glowX - 150}px, ${glowY - 150}px)`;
            requestAnimationFrame(updateGlow);
        }
        updateGlow();

        // Intensify on interactive elements
        document.addEventListener('mouseover', e => {
            const target = e.target.closest('a, button, [data-tilt]');
            if (target) {
                cursorGlow.classList.add('cursor-glow-active');
            }
        });
        document.addEventListener('mouseout', e => {
            const target = e.target.closest('a, button, [data-tilt]');
            if (target) {
                cursorGlow.classList.remove('cursor-glow-active');
            }
        });
    }

    /* ===================================================
       3. 3D TILT CARDS — data-tilt attribute
       =================================================== */
    document.querySelectorAll('[data-tilt]').forEach(card => {
        card.style.transformStyle = 'preserve-3d';
        card.style.willChange = 'transform';

        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -8;
            const rotateY = ((x - centerX) / centerX) * 8;

            card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            card.style.transition = 'transform 0.5s ease';
            setTimeout(() => { card.style.transition = ''; }, 500);
        });

        card.addEventListener('mouseenter', () => {
            card.style.transition = 'transform 0.15s ease';
            setTimeout(() => { card.style.transition = ''; }, 150);
        });
    });

    /* ===================================================
       4. MAGNETIC BUTTONS — data-magnetic attribute
       =================================================== */
    document.querySelectorAll('[data-magnetic]').forEach(btn => {
        btn.addEventListener('mousemove', e => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
            btn.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            setTimeout(() => { btn.style.transition = ''; }, 400);
        });
        btn.addEventListener('mouseenter', () => {
            btn.style.transition = 'transform 0.15s ease';
        });
    });

    /* ===================================================
       5. STAGGERED REVEAL — Enhanced IntersectionObserver
       =================================================== */
    const revealElements = document.querySelectorAll('[data-reveal]');
    if (revealElements.length) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const direction = el.dataset.reveal || 'up';
                    el.classList.add('revealed', `reveal-${direction}`);
                    revealObserver.unobserve(el);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
        revealElements.forEach(el => revealObserver.observe(el));
    }

    /* ===================================================
       6. TEXT SCRAMBLE — data-scramble attribute
       =================================================== */
    class TextScramble {
        constructor(el) {
            this.el = el;
            this.chars = '!<>-_\\/[]{}—=+*^?#鬼滅刃炎水雷風岩霞蛇恋音花獣月';
            this.originalText = el.textContent;
            this.isAnimated = false;
        }
        animate() {
            if (this.isAnimated) return;
            this.isAnimated = true;
            const text = this.originalText;
            const length = text.length;
            let frame = 0;
            const totalFrames = length * 2 + 20;

            const update = () => {
                let output = '';
                for (let i = 0; i < length; i++) {
                    if (text[i] === ' ') {
                        output += ' ';
                        continue;
                    }
                    const revealAt = i * 2;
                    if (frame >= revealAt + 10) {
                        output += text[i];
                    } else if (frame >= revealAt) {
                        output += this.chars[Math.floor(Math.random() * this.chars.length)];
                    } else {
                        output += this.chars[Math.floor(Math.random() * this.chars.length)];
                    }
                }
                this.el.textContent = output;
                frame++;
                if (frame < totalFrames) {
                    requestAnimationFrame(update);
                } else {
                    this.el.textContent = this.originalText;
                }
            };
            requestAnimationFrame(update);
        }
    }

    document.querySelectorAll('[data-scramble]').forEach(el => {
        const scrambler = new TextScramble(el);
        const obs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => scrambler.animate(), 200);
                    obs.unobserve(el);
                }
            });
        }, { threshold: 0.5 });
        obs.observe(el);
    });

    /* ===================================================
       7. COUNTER ANIMATION — data-counter attribute
       =================================================== */
    document.querySelectorAll('[data-counter]').forEach(el => {
        const obs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const text = el.textContent.trim();
                    // Extract numeric part
                    const match = text.match(/(\d+)/);
                    if (match) {
                        const target = parseInt(match[1]);
                        const prefix = text.substring(0, text.indexOf(match[1]));
                        const suffix = text.substring(text.indexOf(match[1]) + match[1].length);
                        let current = 0;
                        const duration = 1500;
                        const startTime = performance.now();

                        function updateCounter(now) {
                            const elapsed = now - startTime;
                            const progress = Math.min(elapsed / duration, 1);
                            // Ease out cubic
                            const eased = 1 - Math.pow(1 - progress, 3);
                            current = Math.floor(target * eased);
                            el.textContent = prefix + current + suffix;
                            if (progress < 1) requestAnimationFrame(updateCounter);
                            else el.textContent = text; // restore original
                        }
                        requestAnimationFrame(updateCounter);
                    }
                    obs.unobserve(el);
                }
            });
        }, { threshold: 0.5 });
        obs.observe(el);
    });

    /* ===================================================
       8. PAGE TRANSITIONS — Smooth page navigation
       =================================================== */
    const pageTransition = document.getElementById('page-transition');
    if (pageTransition) {
        // Entrance: reveal page
        window.addEventListener('load', () => {
            pageTransition.classList.add('page-loaded');
        });

        // Exit: animate out on navigation
        document.querySelectorAll('a[href]').forEach(link => {
            const href = link.getAttribute('href');
            // Only intercept internal links
            if (href && href.startsWith('/') && !href.startsWith('//') &&
                !link.getAttribute('target') && !link.hasAttribute('data-no-transition')) {
                link.addEventListener('click', e => {
                    e.preventDefault();
                    pageTransition.classList.remove('page-loaded');
                    pageTransition.classList.add('page-leaving');
                    setTimeout(() => {
                        window.location.href = href;
                    }, 400);
                });
            }
        });
    }

    /* ===================================================
       9. SMOOTH PARALLAX — data-parallax on hero orbs
       =================================================== */
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    if (parallaxElements.length) {
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    const scrollY = window.scrollY;
                    parallaxElements.forEach(el => {
                        const speed = parseFloat(el.dataset.parallax) || 0.3;
                        el.style.transform = `translateY(${scrollY * speed}px)`;
                    });
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    /* ===================================================
       10. CARD SHINE ON HOVER — Enhanced shimmer
       =================================================== */
    document.querySelectorAll('.card-shine').forEach(shine => {
        const parent = shine.parentElement;
        if (parent) {
            parent.addEventListener('mouseenter', () => {
                shine.style.animation = 'shimmer 0.8s ease forwards';
            });
            parent.addEventListener('mouseleave', () => {
                shine.style.animation = 'none';
                shine.style.left = '-100%';
            });
        }
    });

    /* ===================================================
       11. GLITCH TEXT — For 404 page
       =================================================== */
    document.querySelectorAll('[data-glitch]').forEach(el => {
        el.setAttribute('data-text', el.textContent);
    });

    /* ===================================================
       12. NAVBAR HIDE/SHOW ON SCROLL
       =================================================== */
    let lastScrollY = window.scrollY;
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY > lastScrollY && currentScrollY > 200) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }
            lastScrollY = currentScrollY;
        });
    }

    /* ===================================================
       13. RIPPLE EFFECT ON BUTTONS
       =================================================== */
    document.querySelectorAll('[data-ripple]').forEach(btn => {
        btn.style.position = 'relative';
        btn.style.overflow = 'hidden';
        btn.addEventListener('click', e => {
            const rect = btn.getBoundingClientRect();
            const ripple = document.createElement('span');
            const size = Math.max(rect.width, rect.height);
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                border-radius: 50%;
                background: rgba(255,255,255,0.25);
                transform: scale(0);
                animation: ripple-expand 0.6s ease forwards;
                left: ${e.clientX - rect.left - size / 2}px;
                top: ${e.clientY - rect.top - size / 2}px;
                pointer-events: none;
            `;
            btn.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

});
