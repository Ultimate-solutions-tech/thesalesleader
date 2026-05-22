/**
 * ================================================================
 * ADSPIRE - Complete Website JavaScript
 * Author: Dada Sunday Ifeoluwa / Adspire
 * Version: 2.0.0
 * ================================================================
 */

document.addEventListener('DOMContentLoaded', function () {
    'use strict';

    // ================================================================
    // CONFIGURATION & INITIALIZATION
    // ================================================================
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Set current year
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Initialize all modules
    initNavigation();
    initTypingEffect();
    if (!prefersReducedMotion) initParticles();
    initCountdown();
    initScrollAnimations();
    initCounters();
    initCarousel();
    initCalculator();
    initQuiz();
    initChat();
    initExitPopup();
    initVideoPlayer();
    initForms();
    initStickyCTA();
    initTimeline();

    // ================================================================
    // 1. NAVIGATION
    // ================================================================
    function initNavigation() {
        const navbar = document.getElementById('navbar');
        const hamburger = document.getElementById('hamburger');
        const navLinks = document.getElementById('navLinks');
        const mobileOverlay = document.getElementById('mobileOverlay');
        const allNavLinks = document.querySelectorAll('.nav-link');

        if (!navbar || !hamburger || !navLinks) return;

        // ── Scroll behavior ──────────────────────────────────────────
        function handleNavScroll() {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            // Active section highlighting
            const sections = document.querySelectorAll('section[id]');
            let currentSection = '';

            sections.forEach(section => {
                const sectionTop = section.offsetTop - 120;
                const sectionHeight = section.offsetHeight;
                if (currentScroll >= sectionTop && currentScroll < sectionTop + sectionHeight) {
                    currentSection = section.getAttribute('id');
                }
            });

            allNavLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('data-section') === currentSection) {
                    link.classList.add('active');
                }
            });
        }

        window.addEventListener('scroll', throttle(handleNavScroll, 100), { passive: true });
        handleNavScroll();

        // ── Mobile menu ───────────────────────────────────────────────
        function openMobileMenu() {
            hamburger.classList.add('active');
            navLinks.classList.add('active');
            hamburger.setAttribute('aria-expanded', 'true');
            if (mobileOverlay) mobileOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeMobileMenu() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            if (mobileOverlay) mobileOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }

        hamburger.addEventListener('click', () => {
            hamburger.classList.contains('active') ? closeMobileMenu() : openMobileMenu();
        });

        if (mobileOverlay) mobileOverlay.addEventListener('click', closeMobileMenu);

        allNavLinks.forEach(link => {
            link.addEventListener('click', closeMobileMenu);
        });

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && navLinks.classList.contains('active')) {
                closeMobileMenu();
            }
        });

        // ── Smooth scroll ─────────────────────────────────────────────
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;

                const target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();
                    const navHeight = navbar.offsetHeight || 80;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: prefersReducedMotion ? 'auto' : 'smooth'
                    });
                }
            });
        });
    }

    // ================================================================
    // 2. TYPING EFFECT
    // ================================================================
    function initTypingEffect() {
        const typingElement = document.getElementById('typingText');
        if (!typingElement) return;

        const phrases = [
            'Turn Your Website Into a Revenue Machine',
            'Build a Sales System That Scales',
            'Develop Leadership That Transforms Nations'
        ];

        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        const typeSpeed = 50;
        const deleteSpeed = 30;
        const pauseAfterType = 2200;
        const pauseAfterDelete = 500;

        function type() {
            const currentPhrase = phrases[phraseIndex];

            if (isDeleting) {
                charIndex--;
                typingElement.textContent = currentPhrase.substring(0, charIndex);
            } else {
                charIndex++;
                typingElement.textContent = currentPhrase.substring(0, charIndex);
            }

            let delay = isDeleting ? deleteSpeed : typeSpeed;

            if (!isDeleting && charIndex === currentPhrase.length) {
                delay = pauseAfterType;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                delay = pauseAfterDelete;
            }

            setTimeout(type, delay);
        }

        setTimeout(type, 800);
    }

    // ================================================================
    // 3. PARTICLE ANIMATION
    // ================================================================
    function initParticles() {
        const canvas = document.getElementById('particleCanvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let particles = [];
        let animationId;

        function resizeCanvas() {
            canvas.width = canvas.parentElement.offsetWidth;
            canvas.height = canvas.parentElement.offsetHeight;
        }

        resizeCanvas();
        window.addEventListener('resize', debounce(resizeCanvas, 250));

        class Particle {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = (Math.random() - 0.5) * 0.5;
                this.speedY = (Math.random() - 0.5) * 0.5;
                this.opacity = Math.random() * 0.5 + 0.1;
            }

            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
                if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
                ctx.fill();
            }
        }

        const particleCount = window.innerWidth < 768 ? 30 : 60;
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        function connectParticles() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 120) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(255,255,255,${0.08 * (1 - distance / 120)})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => { p.update(); p.draw(); });
            connectParticles();
            animationId = requestAnimationFrame(animate);
        }

        // Only animate when hero is in view
        const heroObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animate();
                } else {
                    cancelAnimationFrame(animationId);
                }
            });
        }, { threshold: 0 });

        heroObserver.observe(canvas.parentElement);
    }

    // ================================================================
    // 4. COUNTDOWN TIMER
    // ================================================================
    function initCountdown() {
        const daysEl = document.getElementById('countDays');
        const hoursEl = document.getElementById('countHours');
        const minutesEl = document.getElementById('countMinutes');
        const secondsEl = document.getElementById('countSeconds');

        if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

        function getNextSessionDate() {
            const now = new Date();
            const target = new Date();
            const dayOfWeek = now.getDay();             // 0 = Sun, 1 = Mon…
            const daysUntilMonday = dayOfWeek === 1 ? 7 : (1 + 7 - dayOfWeek) % 7;

            target.setDate(now.getDate() + daysUntilMonday);
            target.setHours(10, 0, 0, 0);

            if (target <= now) target.setDate(target.getDate() + 7);
            return target;
        }

        const targetDate = getNextSessionDate();

        function pad(n) { return String(n).padStart(2, '0'); }

        function updateCountdown() {
            const now = new Date();
            const diff = targetDate - now;

            if (diff <= 0) {
                daysEl.textContent = hoursEl.textContent =
                    minutesEl.textContent = secondsEl.textContent = '00';
                return;
            }

            const days = Math.floor(diff / 86400000);
            const hours = Math.floor((diff % 86400000) / 3600000);
            const minutes = Math.floor((diff % 3600000) / 60000);
            const seconds = Math.floor((diff % 60000) / 1000);

            daysEl.textContent = pad(days);
            hoursEl.textContent = pad(hours);
            minutesEl.textContent = pad(minutes);
            secondsEl.textContent = pad(seconds);
        }

        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    // ================================================================
    // 5. SCROLL ANIMATIONS (INTERSECTION OBSERVER)
    // ================================================================
    function initScrollAnimations() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        if (!elements.length) return;

        // Set initial hidden state
        elements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(35px)';
            el.style.transition = 'opacity 0.65s ease, transform 0.65s ease';
        });

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = parseInt(entry.target.dataset.delay) || 0;
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, delay);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        });

        elements.forEach(el => observer.observe(el));
    }

    // ================================================================
    // 6. COUNTER ANIMATIONS
    // ================================================================
    function initCounters() {
        // Supports both [data-count] and .counter [data-target]
        const counters = document.querySelectorAll('[data-count], .counter[data-target]');
        if (!counters.length) return;

        const counterObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.6 });

        counters.forEach(counter => counterObserver.observe(counter));

        function animateCounter(el) {
            // Accept data-target (HTML) or data-count (JS API)
            const target = parseFloat(el.dataset.target ?? el.dataset.count) || 0;
            const duration = 2000;
            const start = performance.now();

            function easeOut(t) { return 1 - Math.pow(1 - t, 4); }

            function step(now) {
                const elapsed = now - start;
                const progress = Math.min(elapsed / duration, 1);
                const value = Math.round(target * easeOut(progress));
                el.textContent = value;
                if (progress < 1) requestAnimationFrame(step);
                else el.textContent = target % 1 === 0 ? target : target.toFixed(1);
            }

            requestAnimationFrame(step);
        }
    }

    // ================================================================
    // 7. TESTIMONIAL CAROUSEL
    // ================================================================
    function initCarousel() {
        const carousel = document.getElementById('testimonialCarousel');
        if (!carousel) return;

        const track = document.getElementById('carouselTrack');
        const slides = track ? track.querySelectorAll('.testimonial-slide') : [];
        const prevBtn = document.getElementById('carouselPrev');
        const nextBtn = document.getElementById('carouselNext');
        const dotsContainer = document.getElementById('carouselDots');

        if (!track || !slides.length) return;

        let currentIndex = 0;
        let autoplayInterval;
        let touchStartX = 0;
        let isDragging = false;

        const total = slides.length;

        // Build dots
        if (dotsContainer) {
            slides.forEach((_, i) => {
                const dot = document.createElement('button');
                dot.classList.add('carousel-dot');
                dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
                dot.setAttribute('role', 'tab');
                if (i === 0) dot.classList.add('active');
                dot.addEventListener('click', () => { goTo(i); resetAutoplay(); });
                dotsContainer.appendChild(dot);
            });
        }

        function goTo(index) {
            if (index < 0) index = total - 1;
            if (index >= total) index = 0;
            currentIndex = index;

            track.style.transition = prefersReducedMotion ? 'none' : 'transform 0.5s ease';
            track.style.transform = `translateX(-${currentIndex * 100}%)`;

            // Dots
            dotsContainer?.querySelectorAll('.carousel-dot').forEach((dot, i) => {
                dot.classList.toggle('active', i === currentIndex);
                dot.setAttribute('aria-selected', i === currentIndex);
            });

            // Slide visibility
            slides.forEach((slide, i) => {
                slide.setAttribute('aria-hidden', String(i !== currentIndex));
            });
        }

        prevBtn?.addEventListener('click', () => { goTo(currentIndex - 1); resetAutoplay(); });
        nextBtn?.addEventListener('click', () => { goTo(currentIndex + 1); resetAutoplay(); });

        // Keyboard
        carousel.addEventListener('keydown', e => {
            if (e.key === 'ArrowLeft') { goTo(currentIndex - 1); resetAutoplay(); }
            if (e.key === 'ArrowRight') { goTo(currentIndex + 1); resetAutoplay(); }
        });

        // Touch / drag
        track.addEventListener('touchstart', e => {
            touchStartX = e.changedTouches[0].screenX;
            isDragging = true;
        }, { passive: true });

        track.addEventListener('touchend', e => {
            if (!isDragging) return;
            const diff = touchStartX - e.changedTouches[0].screenX;
            if (Math.abs(diff) > 50) {
                diff > 0 ? goTo(currentIndex + 1) : goTo(currentIndex - 1);
                resetAutoplay();
            }
            isDragging = false;
        }, { passive: true });

        // Autoplay
        function startAutoplay() {
            autoplayInterval = setInterval(() => goTo(currentIndex + 1), 5000);
        }
        function resetAutoplay() {
            clearInterval(autoplayInterval);
            startAutoplay();
        }

        carousel.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
        carousel.addEventListener('mouseleave', startAutoplay);

        goTo(0);
        if (!prefersReducedMotion) startAutoplay();
    }

    // ================================================================
    // 8. ROI CALCULATOR
    // ================================================================
    function initCalculator() {
        const calcBtn = document.getElementById('calculateROI');
        const calcResults = document.getElementById('calcResults');

        if (!calcBtn) return;

        const visitorsInput = document.getElementById('monthlyVisitors');
        const conversionInput = document.getElementById('conversionRate');
        const orderValueInput = document.getElementById('avgOrderValue');
        const currentRevenueEl = document.getElementById('currentRevenue');
        const projectedRevenueEl = document.getElementById('projectedRevenue');
        const revenueIncreaseEl = document.getElementById('revenueIncrease');

        calcBtn.addEventListener('click', () => {
            const visitors = parseFloat(visitorsInput?.value) || 0;
            const convRate = parseFloat(conversionInput?.value) || 0;
            const orderVal = parseFloat(orderValueInput?.value) || 0;

            if (visitors <= 0 || convRate <= 0 || orderVal <= 0) {
                shakeElement(calcBtn);
                return;
            }

            // Current revenue
            const currentConversions = visitors * (convRate / 100);
            const currentRevenue = currentConversions * orderVal;

            // Projected (avg 50% conversion rate improvement)
            const projectedConvRate = convRate * 1.5;
            const projectedConversions = visitors * (projectedConvRate / 100);
            const projectedRevenue = projectedConversions * orderVal;
            const increase = projectedRevenue - currentRevenue;

            // Show results
            if (calcResults) {
                calcResults.style.display = 'block';
                calcResults.style.opacity = '0';
                calcResults.style.transform = 'translateY(20px)';

                // Animate in
                setTimeout(() => {
                    calcResults.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    calcResults.style.opacity = '1';
                    calcResults.style.transform = 'translateY(0)';
                }, 10);
            }

            // Button state
            calcBtn.textContent = 'Calculating...';
            calcBtn.disabled = true;

            setTimeout(() => {
                if (currentRevenueEl) animateValue(currentRevenueEl, currentRevenue, '₦');
                if (projectedRevenueEl) animateValue(projectedRevenueEl, projectedRevenue, '₦');
                if (revenueIncreaseEl) animateValue(revenueIncreaseEl, increase, '₦');

                calcBtn.innerHTML = '<i class="fas fa-calculator"></i> Calculate My Potential';
                calcBtn.disabled = false;

                // Scroll to results
                calcResults?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 600);
        });

        function animateValue(el, value, prefix = '') {
            const duration = 1200;
            const start = performance.now();

            function step(now) {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.round(value * eased);
                el.textContent = prefix + current.toLocaleString();
                if (progress < 1) requestAnimationFrame(step);
                else el.textContent = prefix + Math.round(value).toLocaleString();
            }

            requestAnimationFrame(step);
        }

        // Allow Enter key on inputs
        [visitorsInput, conversionInput, orderValueInput].forEach(input => {
            input?.addEventListener('keydown', e => {
                if (e.key === 'Enter') calcBtn.click();
            });
        });
    }

    // ================================================================
    // 9. QUIZ ASSESSMENT
    // ================================================================
    function initQuiz() {
        const startBtn = document.getElementById('startQuiz');
        const quizIntro = document.getElementById('quizIntro');
        const quizBody = document.getElementById('quizBody');
        const quizResults = document.getElementById('quizResults');
        const quizQuestionsEl = document.getElementById('quizQuestions');
        const progressFill = document.getElementById('quizProgressFill');
        const progressText = document.getElementById('quizProgressText');
        const prevBtn = document.getElementById('quizPrev');
        const nextBtn = document.getElementById('quizNext');

        if (!startBtn || !quizIntro || !quizBody) return;

        const questions = [
            {
                text: 'Does your website have a clear, single call-to-action above the fold?',
                options: ['Yes, very clear', 'Somewhat clear', 'Not really', 'I\'m not sure']
            },
            {
                text: 'How would you describe your current website\'s conversion rate?',
                options: ['Above 5% — great', '2–5% — average', 'Below 2% — poor', 'I don\'t track it']
            },
            {
                text: 'Do you have a documented sales process your team follows?',
                options: ['Yes, fully documented', 'Partially documented', 'It\'s in my head', 'No process at all']
            },
            {
                text: 'How predictable is your monthly revenue?',
                options: ['Very predictable', 'Somewhat predictable', 'Highly unpredictable', 'No idea']
            },
            {
                text: 'Do you have a formal lead nurturing / follow-up system?',
                options: ['Yes, fully automated', 'Manual follow-up', 'Inconsistent', 'No system at all']
            },
            {
                text: 'How would you rate your leadership team\'s capacity to scale the business?',
                options: ['Excellent — ready to scale', 'Good but gaps exist', 'We\'re stretched thin', 'This is the main blocker']
            },
            {
                text: 'What best describes your biggest business challenge right now?',
                options: ['Getting more traffic', 'Converting traffic to sales', 'Building a sales team', 'Scaling leadership & systems']
            }
        ];

        let currentQ = 0;
        let answers = new Array(questions.length).fill(null);

        // Build question HTML
        function renderQuestion(index) {
            const q = questions[index];
            quizQuestionsEl.innerHTML = `
                <div class="quiz-question">
                    <h3 class="quiz-question-text">${q.text}</h3>
                    <div class="quiz-options">
                        ${q.options.map((opt, i) => `
                            <button class="quiz-option ${answers[index] === i ? 'selected' : ''}"
                                    data-index="${i}" 
                                    aria-pressed="${answers[index] === i}">
                                <span class="option-letter">${String.fromCharCode(65 + i)}</span>
                                <span class="option-text">${opt}</span>
                            </button>
                        `).join('')}
                    </div>
                </div>
            `;

            // Bind option clicks
            quizQuestionsEl.querySelectorAll('.quiz-option').forEach(btn => {
                btn.addEventListener('click', () => {
                    const idx = parseInt(btn.dataset.index);
                    answers[currentQ] = idx;

                    quizQuestionsEl.querySelectorAll('.quiz-option').forEach(b => {
                        b.classList.remove('selected');
                        b.setAttribute('aria-pressed', 'false');
                    });
                    btn.classList.add('selected');
                    btn.setAttribute('aria-pressed', 'true');

                    // Auto-advance after short delay
                    setTimeout(() => {
                        if (currentQ < questions.length - 1) {
                            currentQ++;
                            renderQuestion(currentQ);
                            updateProgress();
                        } else {
                            showResults();
                        }
                    }, 400);
                });
            });

            updateProgress();
            updateNavButtons();
        }

        function updateProgress() {
            const pct = ((currentQ + 1) / questions.length) * 100;
            if (progressFill) progressFill.style.width = pct + '%';
            if (progressText) progressText.textContent = `Question ${currentQ + 1} of ${questions.length}`;
        }

        function updateNavButtons() {
            if (prevBtn) prevBtn.style.display = currentQ > 0 ? 'inline-flex' : 'none';
            if (nextBtn) {
                nextBtn.textContent = currentQ === questions.length - 1 ? 'See Results →' : 'Next →';
            }
        }

        // Next button
        nextBtn?.addEventListener('click', () => {
            if (answers[currentQ] === null) {
                shakeElement(quizQuestionsEl);
                return;
            }
            if (currentQ < questions.length - 1) {
                currentQ++;
                renderQuestion(currentQ);
            } else {
                showResults();
            }
        });

        // Prev button
        prevBtn?.addEventListener('click', () => {
            if (currentQ > 0) {
                currentQ--;
                renderQuestion(currentQ);
            }
        });

        function getScore() {
            // Score 0–3 per answer (0 = best, 3 = needs most help)
            return answers.reduce((sum, a) => sum + (a !== null ? a : 0), 0);
        }

        function showResults() {
            const score = getScore();
            const maxScore = questions.length * 3;
            const pct = Math.round((score / maxScore) * 100);

            // Determine category
            let category, title, description, recommendation;

            if (pct <= 25) {
                category = 'excellent';
                title = '🏆 You\'re Highly Optimized!';
                description = 'Your business systems are strong. You\'re ahead of most entrepreneurs.';
                recommendation = 'Focus on scaling what\'s already working. Let\'s discuss advanced growth strategies.';
            } else if (pct <= 50) {
                category = 'good';
                title = '📈 You Have a Solid Foundation';
                description = 'Good fundamentals with clear opportunities for significant improvement.';
                recommendation = 'Our Sales System Build package would help you systematize your wins and plug key gaps.';
            } else if (pct <= 75) {
                category = 'growing';
                title = '🌱 Room for Major Growth';
                description = 'You\'re leaving significant revenue on the table with your current setup.';
                recommendation = 'Our Growth package is designed exactly for where you are. Let\'s build proper systems.';
            } else {
                category = 'urgent';
                title = '⚡ Urgent Action Needed';
                description = 'Your business has serious gaps that are actively costing you customers and revenue.';
                recommendation = 'Book a free strategy call today. Every day without a system is revenue lost.';
            }

            quizBody.style.display = 'none';
            quizResults.style.display = 'block';
            quizResults.innerHTML = `
                <div class="quiz-results-inner">
                    <div class="quiz-score-display">
                        <div class="quiz-score-ring">
                            <svg viewBox="0 0 120 120" class="score-svg">
                                <circle cx="60" cy="60" r="50" fill="none" stroke="#e2e8f0" stroke-width="10"/>
                                <circle cx="60" cy="60" r="50" fill="none" stroke="#3B82F6" stroke-width="10"
                                    stroke-dasharray="${(pct / 100) * 314} 314"
                                    stroke-dashoffset="78.5"
                                    stroke-linecap="round"
                                    transform="rotate(-90 60 60)"/>
                            </svg>
                            <div class="score-label">
                                <span class="score-number" id="quizScoreNumber">0</span>
                                <span class="score-sub">Needs Work</span>
                            </div>
                        </div>
                    </div>
                    <h3 class="quiz-result-title">${title}</h3>
                    <p class="quiz-result-description">${description}</p>
                    <div class="quiz-recommendation">
                        <i class="fas fa-lightbulb"></i>
                        <p>${recommendation}</p>
                    </div>
                    <div class="quiz-result-actions">
                        <a href="#contact" class="btn btn-gold btn-lg">
                            <i class="fas fa-calendar-check"></i> Book Free Strategy Call
                        </a>
                        <button class="btn btn-outline" id="quizRestart">
                            <i class="fas fa-redo"></i> Retake Assessment
                        </button>
                    </div>
                </div>
            `;

            // Animate score number
            const scoreNumEl = document.getElementById('quizScoreNumber');
            if (scoreNumEl) {
                let count = 0;
                const target = pct;
                const interval = setInterval(() => {
                    count += 2;
                    scoreNumEl.textContent = count + '%';
                    if (count >= target) {
                        clearInterval(interval);
                        scoreNumEl.textContent = target + '%';
                    }
                }, 25);
            }

            // Restart
            document.getElementById('quizRestart')?.addEventListener('click', () => {
                currentQ = 0;
                answers = new Array(questions.length).fill(null);
                quizResults.style.display = 'none';
                quizBody.style.display = 'block';
                renderQuestion(0);
            });
        }

        // Start quiz
        startBtn.addEventListener('click', () => {
            quizIntro.style.display = 'none';
            quizBody.style.display = 'block';
            renderQuestion(0);
        });
    }

    // ================================================================
    // 10. CHAT WIDGET
    // ================================================================
    function initChat() {
        const chatWidget = document.getElementById('chatWidget');
        const chatToggle = document.getElementById('chatToggle');
        const chatWindow = document.getElementById('chatWindow');
        const chatMinimize = document.getElementById('chatMinimize');
        const chatInput = document.getElementById('chatInput');
        const chatSend = document.getElementById('chatSend');
        const chatMessages = document.getElementById('chatMessages');
        const chatBadge = chatToggle?.querySelector('.chat-badge');
        const iconOpen = chatToggle?.querySelector('.chat-icon-open');
        const iconClose = chatToggle?.querySelector('.chat-icon-close');

        if (!chatWidget || !chatToggle || !chatWindow) return;

        let isOpen = false;
        let hasInteracted = false;
        let messageCount = 0;

        // Conversation responses map
        const responses = {
            website: '🌐 Great! Website conversion is Pillar 1 of The Triple Conversion System™. Most websites are missing 3-5 critical conversion elements.\n\nWould you like a free website audit to see exactly what\'s holding yours back?',
            sales: '📈 Love that focus! Consistent sales come from building a system — not from hustle.\n\nOur Sales System Build has helped clients increase close rates by 40%+. Want to learn more?',
            system: '🎯 The Triple Conversion System™ integrates:\n\n1️⃣ Websites That Work 24/7\n2️⃣ Systems That Sell\n3️⃣ Leaders Who Last\n\nIt\'s designed for entrepreneurs who want real, lasting growth. Which pillar resonates most with you?',
            pricing: '💰 Our engagements are tailored to your specific situation.\n\nThe best first step is a free 30-minute strategy call where we\'ll assess your needs and recommend the right path.\n\nShall I help you book one?',
            hello: '👋 Great to meet you! I\'m here to help you grow your business with Adspire.\n\nWhat area would you like to focus on — website, sales, or leadership?',
            default: 'That\'s a great question! For the most accurate answer, I\'d recommend booking a free strategy call with Dada directly.\n\nHe\'ll assess your specific situation and give you a clear action plan. Interested?'
        };

        function getBotResponse(text) {
            const t = text.toLowerCase();
            if (t.includes('website') || t.includes('web') || t.includes('design')) return responses.website;
            if (t.includes('sales') || t.includes('sell') || t.includes('revenue') || t.includes('improve')) return responses.sales;
            if (t.includes('system') || t.includes('triple') || t.includes('conversion')) return responses.system;
            if (t.includes('price') || t.includes('cost') || t.includes('how much') || t.includes('pricing')) return responses.pricing;
            if (t.includes('hi') || t.includes('hello') || t.includes('hey')) return responses.hello;
            return responses.default;
        }

        function openChat() {
            isOpen = true;
            chatWindow.style.display = 'flex';
            chatToggle.setAttribute('aria-expanded', 'true');
            if (iconOpen) iconOpen.style.display = 'none';
            if (iconClose) iconClose.style.display = 'inline';
            if (chatBadge) chatBadge.style.display = 'none';
            if (!hasInteracted) {
                hasInteracted = true;
                setTimeout(() => chatInput?.focus(), 300);
            }
        }

        function closeChat() {
            isOpen = false;
            chatWindow.style.display = 'none';
            chatToggle.setAttribute('aria-expanded', 'false');
            if (iconOpen) iconOpen.style.display = 'inline';
            if (iconClose) iconClose.style.display = 'none';
        }

        chatToggle.addEventListener('click', () => {
            isOpen ? closeChat() : openChat();
        });

        chatMinimize?.addEventListener('click', closeChat);

        function addMessage(text, sender = 'bot') {
            messageCount++;
            const msgEl = document.createElement('div');
            msgEl.classList.add('chat-message', `chat-message-${sender === 'user' ? 'sent' : 'received'}`);

            const bubble = document.createElement('p');
            bubble.innerHTML = text.replace(/\n/g, '<br>');

            const timeEl = document.createElement('span');
            timeEl.classList.add('chat-time');
            timeEl.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            msgEl.appendChild(bubble);
            msgEl.appendChild(timeEl);

            if (chatMessages) {
                chatMessages.appendChild(msgEl);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }
        }

        function showTypingIndicator() {
            const el = document.createElement('div');
            el.classList.add('chat-message', 'chat-message-received', 'chat-typing-indicator');
            el.id = 'typingIndicator';
            el.innerHTML = '<p><span class="dot"></span><span class="dot"></span><span class="dot"></span></p>';
            chatMessages?.appendChild(el);
            chatMessages && (chatMessages.scrollTop = chatMessages.scrollHeight);
        }

        function hideTypingIndicator() {
            document.getElementById('typingIndicator')?.remove();
        }

        function sendUserMessage(text) {
            if (!text.trim()) return;
            addMessage(text, 'user');
            if (chatInput) chatInput.value = '';

            showTypingIndicator();
            setTimeout(() => {
                hideTypingIndicator();
                addMessage(getBotResponse(text), 'bot');

                // After several exchanges, prompt booking
                if (messageCount >= 4) {
                    setTimeout(() => {
                        addMessage('📅 Ready to take the next step? <a href="#contact" style="color:#F59E0B;font-weight:600;">Book your free 30-min strategy call here.</a>', 'bot');
                    }, 1000);
                }
            }, 900 + Math.random() * 500);
        }

        // Chat starters
        chatWidget.querySelectorAll('.chat-starter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const msg = btn.dataset.message;
                if (msg) sendUserMessage(msg);
                // Hide starters after use
                chatWidget.querySelector('.chat-starters')?.remove();
            });
        });

        chatSend?.addEventListener('click', () => {
            sendUserMessage(chatInput?.value || '');
            chatWidget.querySelector('.chat-starters')?.remove();
        });

        chatInput?.addEventListener('keydown', e => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendUserMessage(chatInput.value);
                chatWidget.querySelector('.chat-starters')?.remove();
            }
        });

        // Show badge after 6 seconds if not interacted
        setTimeout(() => {
            if (!hasInteracted && chatBadge) {
                chatBadge.style.display = 'flex';
            }
        }, 6000);
    }

    // ================================================================
    // 11. EXIT INTENT POPUP
    // ================================================================
    function initExitPopup() {
        const popup = document.getElementById('exitPopup');
        const closeBtn = document.getElementById('popupClose');
        const form = document.getElementById('exitPopupForm');

        if (!popup) return;

        let hasShown = false;
        if (sessionStorage.getItem('exitPopupShown')) return;

        function showPopup() {
            if (hasShown) return;
            hasShown = true;
            popup.style.display = 'flex';
            // Animate in
            setTimeout(() => popup.classList.add('active'), 10);
            document.body.style.overflow = 'hidden';
            sessionStorage.setItem('exitPopupShown', 'true');
            closeBtn?.focus();
        }

        function closePopup() {
            popup.classList.remove('active');
            setTimeout(() => { popup.style.display = 'none'; }, 300);
            document.body.style.overflow = '';
        }

        // Exit intent on desktop
        document.addEventListener('mouseleave', e => {
            if (e.clientY <= 0 && !hasShown) setTimeout(showPopup, 200);
        });

        // Mobile: show after 60% scroll then scroll up
        let maxScroll = 0;
        window.addEventListener('scroll', throttle(() => {
            const scrollPct = (window.pageYOffset / (document.body.scrollHeight - window.innerHeight)) * 100;
            if (scrollPct > maxScroll) maxScroll = scrollPct;
            if (maxScroll > 60 && scrollPct < maxScroll - 20 && !hasShown) showPopup();
        }, 400), { passive: true });

        // Close handlers
        closeBtn?.addEventListener('click', closePopup);

        // Click on overlay backdrop
        popup.addEventListener('click', e => {
            if (e.target === popup) closePopup();
        });

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && hasShown) closePopup();
        });

        // Form submission
        form?.addEventListener('submit', e => {
            e.preventDefault();
            const emailInput = form.querySelector('input[type="email"]');
            const email = emailInput?.value.trim();

            if (email && isValidEmail(email)) {
                form.innerHTML = `
                    <div class="popup-success" style="text-align:center;padding:20px 0;">
                        <div style="font-size:3rem;margin-bottom:12px;">🎉</div>
                        <h3 style="margin-bottom:8px;">You're In!</h3>
                        <p>Check your inbox — the guide is on its way.</p>
                    </div>
                `;
                trackEvent('popup_form_submit', { email });
                setTimeout(closePopup, 4000);
            } else {
                emailInput?.classList.add('error');
                emailInput?.setAttribute('aria-invalid', 'true');
                setTimeout(() => {
                    emailInput?.classList.remove('error');
                    emailInput?.setAttribute('aria-invalid', 'false');
                }, 2000);
            }
        });
    }

    // ================================================================
    // 12. VIDEO PLAYER
    // ================================================================
    function initVideoPlayer() {
        const videoPoster = document.getElementById('videoPoster');
        const videoEmbed = document.getElementById('videoEmbed');
        const videoPlayBtn = document.getElementById('videoPlayBtn');

        if (!videoPlayBtn || !videoPoster) return;

        videoPlayBtn.addEventListener('click', () => {
            // Fade out poster
            videoPoster.style.transition = 'opacity 0.4s ease';
            videoPoster.style.opacity = '0';

            setTimeout(() => {
                videoPoster.style.display = 'none';
                if (videoEmbed) {
                    videoEmbed.style.display = 'flex';
                    videoEmbed.style.opacity = '0';
                    videoEmbed.style.transition = 'opacity 0.4s ease';
                    setTimeout(() => { videoEmbed.style.opacity = '1'; }, 10);
                }
            }, 400);

            trackEvent('video_play', { video: 'hero_intro' });
        });
    }

    // ================================================================
    // 13. FORMS (Newsletter + general)
    // ================================================================
    function initForms() {
        // Newsletter form in footer
        const newsletterForm = document.getElementById('newsletterForm');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', async e => {
                e.preventDefault();
                const emailInput = newsletterForm.querySelector('input[type="email"]');
                const email = emailInput?.value.trim();
                const submitBtn = newsletterForm.querySelector('button[type="submit"]');

                if (!email || !isValidEmail(email)) {
                    emailInput?.classList.add('error');
                    setTimeout(() => emailInput?.classList.remove('error'), 2000);
                    return;
                }

                // Loading state
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
                }

                // Simulate API call
                await delay(1200);

                newsletterForm.innerHTML = `
                    <div class="newsletter-success" style="color:#10B981;font-weight:600;text-align:center;padding:12px 0;">
                        <i class="fas fa-check-circle"></i> You're subscribed! Welcome aboard 🚀
                    </div>
                `;

                trackEvent('newsletter_subscribe', { source: 'footer' });
            });
        }

        // Framework Guide button (triggers popup or redirect)
        const frameworkBtn = document.getElementById('frameworkGuideBtn');
        frameworkBtn?.addEventListener('click', e => {
            e.preventDefault();
            // Show exit popup with guide offer, or redirect to a landing page
            const popup = document.getElementById('exitPopup');
            if (popup) {
                sessionStorage.removeItem('exitPopupShown'); // Allow re-show
                popup.style.display = 'flex';
                setTimeout(() => popup.classList.add('active'), 10);
                document.body.style.overflow = 'hidden';
            }
        });
    }

    // ================================================================
    // 14. STICKY CTA BAR
    // ================================================================
    function initStickyCTA() {
        // HTML uses id="stickyCta" (lowercase a)
        const ctaBar = document.getElementById('stickyCta');
        if (!ctaBar) return;

        let isDismissed = false;
        if (sessionStorage.getItem('ctaDismissed')) {
            isDismissed = true;
            return;
        }

        const heroSection = document.getElementById('hero');

        if (heroSection) {
            const observer = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting && !isDismissed) {
                        ctaBar.classList.add('visible');
                        ctaBar.setAttribute('aria-hidden', 'false');
                    } else {
                        ctaBar.classList.remove('visible');
                        ctaBar.setAttribute('aria-hidden', 'true');
                    }
                });
            }, { threshold: 0.05 });

            observer.observe(heroSection);
        }

        // Hide when contact section is fully visible
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            const contactObserver = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        ctaBar.classList.remove('visible');
                    }
                });
            }, { threshold: 0.3 });
            contactObserver.observe(contactSection);
        }
    }

    // ================================================================
    // 15. TIMELINE ANIMATION
    // ================================================================
    function initTimeline() {
        const timelineItems = document.querySelectorAll('.timeline-item');
        const timelineFill = document.getElementById('timelineFill');

        if (!timelineItems.length) return;

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.4,
            rootMargin: '0px 0px -30px 0px'
        });

        timelineItems.forEach(item => observer.observe(item));

        // Animate the vertical line fill on scroll
        if (timelineFill) {
            const timelineSection = document.querySelector('.timeline-section');

            if (timelineSection) {
                const lineObserver = new IntersectionObserver(entries => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            timelineFill.style.transition = prefersReducedMotion
                                ? 'none' : 'height 2s ease';
                            timelineFill.style.height = '100%';
                        }
                    });
                }, { threshold: 0.1 });

                lineObserver.observe(timelineSection);
            }
        }
    }

    // ================================================================
    // 16. UTILITIES
    // ================================================================

    function throttle(func, limit) {
        let inThrottle;
        return function (...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => (inThrottle = false), limit);
            }
        };
    }

    function debounce(func, wait) {
        let timeout;
        return function (...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    }

    function delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function shakeElement(el) {
        el.classList.add('shake');
        setTimeout(() => el.classList.remove('shake'), 600);
    }

    function trackEvent(eventName, params = {}) {
        if (typeof gtag !== 'undefined') gtag('event', eventName, params);
        if (typeof dataLayer !== 'undefined') dataLayer.push({ event: eventName, ...params });
        if (typeof fbq !== 'undefined') fbq('trackCustom', eventName, params);

        // Dev log
        if (['localhost', '127.0.0.1'].includes(window.location.hostname)) {
            console.log('%c[Adspire Analytics]', 'color:#3B82F6;font-weight:bold;', eventName, params);
        }
    }

    // Lazy-load images with data-src
    function initLazyImages() {
        const images = document.querySelectorAll('img[data-src]');
        if (!images.length) return;

        if ('IntersectionObserver' in window) {
            const imgObserver = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        if (img.dataset.srcset) {
                            img.srcset = img.dataset.srcset;
                        }
                        img.removeAttribute('data-src');
                        img.removeAttribute('data-srcset');
                        img.classList.add('loaded');
                        imgObserver.unobserve(img);
                    }
                });
            }, { rootMargin: '50px 0px', threshold: 0.01 });

            images.forEach(img => imgObserver.observe(img));
        } else {
            // Fallback for older browsers
            images.forEach(img => {
                img.src = img.dataset.src;
                if (img.dataset.srcset) img.srcset = img.dataset.srcset;
                img.classList.add('loaded');
            });
        }
    }

    initLazyImages();

    // ================================================================
    // 17. ACCORDION / FAQ
    // ================================================================
    function initAccordion() {
        const accordionItems = document.querySelectorAll('.faq-item, .accordion-item');
        if (!accordionItems.length) return;

        accordionItems.forEach(item => {
            const trigger = item.querySelector('.faq-question, .accordion-trigger');
            const content = item.querySelector('.faq-answer, .accordion-content');

            if (!trigger || !content) return;

            // Set initial ARIA attributes
            trigger.setAttribute('aria-expanded', 'false');
            content.setAttribute('aria-hidden', 'true');

            // Set initial styles
            content.style.maxHeight = '0';
            content.style.overflow = 'hidden';
            content.style.transition = prefersReducedMotion
                ? 'none'
                : 'max-height 0.4s ease, opacity 0.4s ease';
            content.style.opacity = '0';

            trigger.addEventListener('click', () => {
                const isOpen = item.classList.contains('active');

                // Close all other items (accordion behavior)
                accordionItems.forEach(otherItem => {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        const otherTrigger = otherItem.querySelector('.faq-question, .accordion-trigger');
                        const otherContent = otherItem.querySelector('.faq-answer, .accordion-content');

                        otherItem.classList.remove('active');
                        if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
                        if (otherContent) {
                            otherContent.style.maxHeight = '0';
                            otherContent.style.opacity = '0';
                            otherContent.setAttribute('aria-hidden', 'true');
                        }
                    }
                });

                // Toggle current item
                if (isOpen) {
                    item.classList.remove('active');
                    trigger.setAttribute('aria-expanded', 'false');
                    content.style.maxHeight = '0';
                    content.style.opacity = '0';
                    content.setAttribute('aria-hidden', 'true');
                } else {
                    item.classList.add('active');
                    trigger.setAttribute('aria-expanded', 'true');
                    content.style.maxHeight = content.scrollHeight + 'px';
                    content.style.opacity = '1';
                    content.setAttribute('aria-hidden', 'false');
                }
            });

            // Keyboard support
            trigger.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    trigger.click();
                }
            });
        });
    }

    initAccordion();

    // ================================================================
    // 18. PRICING TOGGLE (Monthly / Annual)
    // ================================================================
    function initPricingToggle() {
        const toggleBtn = document.getElementById('pricingToggle');
        const monthlyPrices = document.querySelectorAll('[data-monthly]');
        const annualPrices = document.querySelectorAll('[data-annual]');
        const savingsLabel = document.querySelector('.pricing-savings');

        if (!toggleBtn) return;

        let isAnnual = false;

        toggleBtn.addEventListener('click', () => {
            isAnnual = !isAnnual;
            toggleBtn.classList.toggle('annual', isAnnual);
            toggleBtn.setAttribute('aria-checked', String(isAnnual));

            monthlyPrices.forEach(el => {
                el.style.display = isAnnual ? 'none' : '';
            });

            annualPrices.forEach(el => {
                el.style.display = isAnnual ? '' : 'none';
            });

            if (savingsLabel) {
                savingsLabel.style.display = isAnnual ? 'inline-flex' : 'none';
            }
        });
    }

    initPricingToggle();

    // ================================================================
    // 19. PORTFOLIO / CASE STUDY FILTER
    // ================================================================
    function initPortfolioFilter() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const portfolioItems = document.querySelectorAll('.portfolio-item, .case-study-item');

        if (!filterBtns.length || !portfolioItems.length) return;

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;

                // Update active button
                filterBtns.forEach(b => {
                    b.classList.remove('active');
                    b.setAttribute('aria-pressed', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-pressed', 'true');

                // Filter items
                portfolioItems.forEach(item => {
                    const category = item.dataset.category || '';
                    const show = filter === 'all' || category.includes(filter);

                    if (show) {
                        item.style.display = '';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.95)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    initPortfolioFilter();

    // ================================================================
    // 20. BACK TO TOP BUTTON
    // ================================================================
    function initBackToTop() {
        const backToTopBtn = document.getElementById('backToTop');
        if (!backToTopBtn) return;

        // Show / hide based on scroll position
        window.addEventListener('scroll', throttle(() => {
            if (window.pageYOffset > 500) {
                backToTopBtn.classList.add('visible');
                backToTopBtn.setAttribute('aria-hidden', 'false');
            } else {
                backToTopBtn.classList.remove('visible');
                backToTopBtn.setAttribute('aria-hidden', 'true');
            }
        }, 200), { passive: true });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? 'auto' : 'smooth'
            });

            // Return focus to top of page
            document.body.focus();
        });
    }

    initBackToTop();

    // ================================================================
    // 21. COOKIE CONSENT BANNER
    // ================================================================
    function initCookieConsent() {
        const cookieBanner = document.getElementById('cookieConsent');
        if (!cookieBanner) return;

        // Check if already accepted
        if (localStorage.getItem('cookiesAccepted')) return;

        const acceptBtn = cookieBanner.querySelector('.cookie-accept');
        const declineBtn = cookieBanner.querySelector('.cookie-decline');
        const customizeBtn = cookieBanner.querySelector('.cookie-customize');

        // Show banner after short delay
        setTimeout(() => {
            cookieBanner.classList.add('visible');
            cookieBanner.setAttribute('aria-hidden', 'false');
        }, 2000);

        function hideBanner() {
            cookieBanner.classList.remove('visible');
            setTimeout(() => {
                cookieBanner.style.display = 'none';
            }, 300);
        }

        acceptBtn?.addEventListener('click', () => {
            localStorage.setItem('cookiesAccepted', 'true');
            localStorage.setItem('cookiePreferences', JSON.stringify({
                necessary: true,
                analytics: true,
                marketing: true
            }));
            hideBanner();
            trackEvent('cookie_consent', { action: 'accepted' });
        });

        declineBtn?.addEventListener('click', () => {
            localStorage.setItem('cookiesAccepted', 'declined');
            localStorage.setItem('cookiePreferences', JSON.stringify({
                necessary: true,
                analytics: false,
                marketing: false
            }));
            hideBanner();
            trackEvent('cookie_consent', { action: 'declined' });
        });

        customizeBtn?.addEventListener('click', () => {
            const customizePanel = document.getElementById('cookieCustomize');
            if (customizePanel) {
                customizePanel.classList.toggle('visible');
            }
        });

        // Save custom preferences
        const savePrefsBtn = document.getElementById('saveCookiePrefs');
        savePrefsBtn?.addEventListener('click', () => {
            const analyticsCheck = document.getElementById('cookieAnalytics');
            const marketingCheck = document.getElementById('cookieMarketing');

            localStorage.setItem('cookiesAccepted', 'custom');
            localStorage.setItem('cookiePreferences', JSON.stringify({
                necessary: true,
                analytics: analyticsCheck?.checked || false,
                marketing: marketingCheck?.checked || false
            }));

            hideBanner();
            trackEvent('cookie_consent', { action: 'customized' });
        });
    }

    initCookieConsent();

    // ================================================================
    // 22. NOTIFICATION TOASTS
    // ================================================================
    function showToast(message, type = 'info', duration = 4000) {
        const toastContainer = document.getElementById('toastContainer') || createToastContainer();

        const toast = document.createElement('div');
        toast.classList.add('toast', `toast-${type}`);
        toast.setAttribute('role', 'alert');
        toast.setAttribute('aria-live', 'polite');

        const icons = {
            success: '✓',
            error: '✕',
            warning: '⚠',
            info: 'ℹ'
        };

        toast.innerHTML = `
            <span class="toast-icon">${icons[type] || icons.info}</span>
            <span class="toast-message">${message}</span>
            <button class="toast-close" aria-label="Close notification">✕</button>
        `;

        // Close button
        toast.querySelector('.toast-close').addEventListener('click', () => {
            dismissToast(toast);
        });

        toastContainer.appendChild(toast);

        // Animate in
        setTimeout(() => toast.classList.add('visible'), 10);

        // Auto dismiss
        const timer = setTimeout(() => dismissToast(toast), duration);

        // Pause on hover
        toast.addEventListener('mouseenter', () => clearTimeout(timer));
        toast.addEventListener('mouseleave', () => {
            setTimeout(() => dismissToast(toast), 1500);
        });
    }

    function dismissToast(toast) {
        toast.classList.remove('visible');
        setTimeout(() => toast.remove(), 300);
    }

    function createToastContainer() {
        const container = document.createElement('div');
        container.id = 'toastContainer';
        container.classList.add('toast-container');
        container.setAttribute('aria-live', 'polite');
        container.setAttribute('aria-atomic', 'false');
        document.body.appendChild(container);
        return container;
    }

    // Expose toast globally
    window.showToast = showToast;

    // ================================================================
    // 23. SMOOTH REVEAL FOR HERO ELEMENTS
    // ================================================================
    function initHeroReveal() {
        const heroElements = document.querySelectorAll('.hero-reveal');
        if (!heroElements.length || prefersReducedMotion) return;

        heroElements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(25px)';
            el.style.transition = `opacity 0.7s ease ${index * 150}ms, transform 0.7s ease ${index * 150}ms`;

            // Trigger after DOM is ready
            setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, 100 + index * 150);
        });
    }

    initHeroReveal();

    // ================================================================
    // 24. SOCIAL PROOF TICKER
    // ================================================================
    function initSocialProofTicker() {
        const ticker = document.getElementById('socialProofTicker');
        if (!ticker || prefersReducedMotion) return;

        const notifications = [
            { name: 'Chidi O.', action: 'just booked a strategy call', time: '2 mins ago', location: 'Lagos' },
            { name: 'Amaka N.', action: 'signed up for the Growth package', time: '7 mins ago', location: 'Abuja' },
            { name: 'Emeka J.', action: 'downloaded the free guide', time: '12 mins ago', location: 'Port Harcourt' },
            { name: 'Funmi A.', action: 'just booked a strategy call', time: '18 mins ago', location: 'Ibadan' },
            { name: 'Tunde B.', action: 'completed the business assessment', time: '24 mins ago', location: 'Kano' }
        ];

        let notifIndex = 0;

        function showNextNotification() {
            const notif = notifications[notifIndex % notifications.length];

            ticker.innerHTML = `
                <div class="ticker-content">
                    <div class="ticker-avatar">${notif.name.charAt(0)}</div>
                    <div class="ticker-text">
                        <strong>${notif.name}</strong> from ${notif.location} ${notif.action}
                        <span class="ticker-time">${notif.time}</span>
                    </div>
                </div>
            `;

            ticker.classList.remove('visible');
            setTimeout(() => ticker.classList.add('visible'), 10);

            // Hide after 4 seconds
            setTimeout(() => {
                ticker.classList.remove('visible');
                notifIndex++;
            }, 4000);
        }

        // Start after 8 seconds, then every 8 seconds
        setTimeout(() => {
            showNextNotification();
            setInterval(showNextNotification, 8000);
        }, 8000);
    }

    initSocialProofTicker();

    // ================================================================
    // 25. PERFORMANCE & ACCESSIBILITY ENHANCEMENTS
    // ================================================================

    // Add reduced motion class for CSS
    if (prefersReducedMotion) {
        document.documentElement.classList.add('reduce-motion');
    }

    // Focus visible polyfill behavior
    document.addEventListener('mousedown', () => {
        document.documentElement.classList.add('using-mouse');
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'Tab') {
            document.documentElement.classList.remove('using-mouse');
        }
    });

    // Prevent flash of unstyled content
    document.documentElement.classList.add('js-loaded');

    // Handle external links - open in new tab with security
    document.querySelectorAll('a[href^="http"]').forEach(link => {
        if (!link.hostname.includes(window.location.hostname)) {
            link.setAttribute('target', '_blank');
            link.setAttribute('rel', 'noopener noreferrer');

            // Add visual indicator if not already present
            if (!link.querySelector('.external-icon') && !link.dataset.noIcon) {
                const icon = document.createElement('span');
                icon.classList.add('external-icon');
                icon.setAttribute('aria-label', '(opens in new tab)');
                icon.innerHTML = ' ↗';
                link.appendChild(icon);
            }
        }
    });

    // Service Worker for offline support (PWA)
    if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js')
                .then(reg => {
                    console.log('[Adspire SW] Registered:', reg.scope);
                })
                .catch(err => {
                    console.warn('[Adspire SW] Registration failed:', err);
                });
        });
    }

    // ================================================================
    // 26. GLOBAL ERROR HANDLER
    // ================================================================
    window.addEventListener('error', e => {
        console.error('[Adspire Error]:', e.message, `(${e.filename}:${e.lineno})`);
        trackEvent('js_error', {
            message: e.message,
            source: e.filename,
            line: e.lineno,
            col: e.colno
        });
    });

    window.addEventListener('unhandledrejection', e => {
        console.error('[Adspire Unhandled Promise]:', e.reason);
        trackEvent('js_promise_error', {
            reason: String(e.reason)
        });
    });

    // ================================================================
    // 27. PUBLIC API
    // ================================================================
    window.Adspire = {
        version: '2.0.0',
        author: 'Dada Sunday Ifeoluwa',

        // Expose utility methods
        showToast,
        trackEvent,

        // Navigation helpers
        scrollTo(sectionId) {
            const section = document.getElementById(sectionId);
            if (!section) return;
            const navHeight = document.getElementById('navbar')?.offsetHeight || 80;
            window.scrollTo({
                top: section.getBoundingClientRect().top + window.pageYOffset - navHeight,
                behavior: prefersReducedMotion ? 'auto' : 'smooth'
            });
        },

        // Chat helpers
        openChat() {
            const chatToggle = document.getElementById('chatToggle');
            const chatWindow = document.getElementById('chatWindow');
            if (chatWindow?.style.display !== 'flex') {
                chatToggle?.click();
            }
        },

        closeChat() {
            const chatWindow = document.getElementById('chatWindow');
            if (chatWindow?.style.display === 'flex') {
                document.getElementById('chatMinimize')?.click();
            }
        },

        // Popup helpers
        showExitPopup() {
            sessionStorage.removeItem('exitPopupShown');
            const popup = document.getElementById('exitPopup');
            if (popup) {
                popup.style.display = 'flex';
                setTimeout(() => popup.classList.add('active'), 10);
                document.body.style.overflow = 'hidden';
            }
        },

        // Re-run counter animations
        refreshCounters() {
            initCounters();
        }
    };

    // ================================================================
    // 28. CONSOLE BRANDING
    // ================================================================
    console.log(
        '%c🚀 ADSPIRE%c  v2.0.0\n%cBuilt with ❤️  by Dada Sunday Ifeoluwa\nhttps://adspire.ng',
        'background:#1E3A5F;color:#F59E0B;font-size:20px;font-weight:900;padding:8px 16px;border-radius:6px 0 0 6px;',
        'background:#F59E0B;color:#1E3A5F;font-size:20px;font-weight:900;padding:8px 16px;border-radius:0 6px 6px 0;',
        'color:#6B7280;font-size:12px;line-height:1.8;'
    );

}); // ── End DOMContentLoaded ──────────────────────────────────────────