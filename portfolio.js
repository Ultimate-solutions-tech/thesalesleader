/**
 * ================================================================
 * ADSPIRE — Portfolio Page JavaScript
 * Author: Dada Sunday Ifeoluwa / Adspire
 * Version: 2.0.0
 *
 * Table of Contents:
 * 1.  Initialization
 * 2.  Navigation
 * 3.  Scroll Animations (Intersection Observer)
 * 4.  Counter Animations
 * 5.  Portfolio Filter
 * 6.  Back to Top
 * 7.  Contact Form
 * 8.  Process Step Hover Effects
 * 9.  Portfolio Card Interactions
 * 10. Testimonial Hover Effects
 * 11. Smooth Scroll
 * 12. Lazy Images
 * 13. Utilities
 * 14. Analytics & Error Handling
 * 15. Public API
 * ================================================================
 */

document.addEventListener('DOMContentLoaded', function () {
    'use strict';

    // ================================================================
    // 1. INITIALIZATION
    // ================================================================
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Set current year
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Focus management
    document.addEventListener('mousedown', () => document.documentElement.classList.add('using-mouse'));
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') document.documentElement.classList.remove('using-mouse');
    });

    // Initialize all modules
    initNavigation();
    initScrollAnimations();
    initCounters();
    initPortfolioFilter();
    initBackToTop();
    initContactForm();
    initProcessSteps();
    initPortfolioCards();
    initTestimonialCards();
    initSmoothScroll();
    initLazyImages();

    // Mark page as loaded
    document.documentElement.classList.add('js-loaded');

    // ================================================================
    // 2. NAVIGATION
    // ================================================================
    function initNavigation() {
        const navbar = document.getElementById('navbar');
        const hamburger = document.getElementById('hamburger');
        const navLinks = document.getElementById('navLinks');
        const mobileOverlay = document.getElementById('mobileOverlay');
        const allNavLinks = document.querySelectorAll('.nav-link');

        if (!navbar || !hamburger || !navLinks) return;

        // ── Scroll behavior ──
        function handleNavScroll() {
            const scrollY = window.pageYOffset;

            if (scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            // Active section highlighting
            const sections = document.querySelectorAll('section[id]');
            let currentSection = '';

            sections.forEach((section) => {
                const top = section.offsetTop - 120;
                const height = section.offsetHeight;
                if (scrollY >= top && scrollY < top + height) {
                    currentSection = section.getAttribute('id');
                }
            });

            allNavLinks.forEach((link) => {
                link.classList.remove('active');
                if (link.getAttribute('data-section') === currentSection) {
                    link.classList.add('active');
                }
            });
        }

        window.addEventListener('scroll', throttle(handleNavScroll, 100), { passive: true });
        handleNavScroll();

        // ── Mobile menu ──
        function openMobileMenu() {
            hamburger.classList.add('active');
            navLinks.classList.add('active');
            hamburger.setAttribute('aria-expanded', 'true');
            if (mobileOverlay) mobileOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';

            // Trap focus
            const firstLink = navLinks.querySelector('a, button');
            if (firstLink) setTimeout(() => firstLink.focus(), 300);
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

        if (mobileOverlay) {
            mobileOverlay.addEventListener('click', closeMobileMenu);
        }

        allNavLinks.forEach((link) => {
            link.addEventListener('click', closeMobileMenu);
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navLinks.classList.contains('active')) {
                closeMobileMenu();
                hamburger.focus();
            }
        });
    }

    // ================================================================
    // 3. SCROLL ANIMATIONS (INTERSECTION OBSERVER)
    // ================================================================
    function initScrollAnimations() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        if (!elements.length || prefersReducedMotion) {
            // Make everything visible immediately
            elements.forEach((el) => {
                el.style.opacity = '1';
                el.style.transform = 'none';
            });
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const delay = parseInt(entry.target.dataset.delay) || 0;

                        setTimeout(() => {
                            entry.target.classList.add('animated');
                        }, delay);

                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -40px 0px',
            }
        );

        elements.forEach((el) => observer.observe(el));
    }

    // ================================================================
    // 4. COUNTER ANIMATIONS
    // ================================================================
    function initCounters() {
        const counters = document.querySelectorAll('[data-count]');
        if (!counters.length) return;

        const counterObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                        counterObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.5 }
        );

        counters.forEach((counter) => counterObserver.observe(counter));

        function animateCounter(el) {
            const target = parseInt(el.dataset.count) || 0;
            const duration = prefersReducedMotion ? 0 : 2000;

            if (duration === 0) {
                el.textContent = target;
                return;
            }

            const startTime = performance.now();

            function easeOutQuart(t) {
                return 1 - Math.pow(1 - t, 4);
            }

            function step(now) {
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const eased = easeOutQuart(progress);
                const current = Math.round(target * eased);

                el.textContent = current;

                if (progress < 1) {
                    requestAnimationFrame(step);
                } else {
                    el.textContent = target;
                }
            }

            requestAnimationFrame(step);
        }
    }

    // ================================================================
    // 5. PORTFOLIO FILTER
    // ================================================================
    function initPortfolioFilter() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const portfolioItems = document.querySelectorAll('.portfolio-card');
        const portfolioGrid = document.getElementById('portfolioGrid');

        if (!filterBtns.length || !portfolioItems.length) return;

        let activeFilter = 'all';
        let isAnimating = false;

        filterBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;

                // Prevent spam clicking during animation
                if (isAnimating || filter === activeFilter) return;
                isAnimating = true;
                activeFilter = filter;

                // Update active button
                filterBtns.forEach((b) => {
                    b.classList.remove('active');
                    b.setAttribute('aria-selected', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-selected', 'true');

                // Animate filter
                filterPortfolio(filter);
            });
        });

        function filterPortfolio(filter) {
            const items = Array.from(portfolioItems);
            let showItems = [];
            let hideItems = [];

            items.forEach((item) => {
                const category = item.dataset.category || '';
                if (filter === 'all' || category === filter) {
                    showItems.push(item);
                } else {
                    hideItems.push(item);
                }
            });

            // Phase 1: Fade out hidden items
            hideItems.forEach((item) => {
                item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                item.style.opacity = '0';
                item.style.transform = 'scale(0.95) translateY(10px)';
            });

            // Phase 2: After fade out, rearrange and fade in
            setTimeout(() => {
                // Hide items
                hideItems.forEach((item) => {
                    item.style.display = 'none';
                });

                // Show items with stagger
                showItems.forEach((item, index) => {
                    item.style.display = '';
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.95) translateY(10px)';

                    setTimeout(() => {
                        item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1) translateY(0)';
                    }, index * 60);
                });

                // Announce to screen readers
                announceFilterResult(showItems.length, filter);

                // Reset animation lock
                setTimeout(() => {
                    isAnimating = false;
                }, showItems.length * 60 + 400);
            }, 300);
        }

        function announceFilterResult(count, filter) {
            const ariaLive = document.getElementById('filterAnnouncement');
            if (!ariaLive) {
                const announcement = document.createElement('div');
                announcement.id = 'filterAnnouncement';
                announcement.setAttribute('role', 'status');
                announcement.setAttribute('aria-live', 'polite');
                announcement.setAttribute('aria-atomic', 'true');
                announcement.classList.add('sr-only');
                announcement.style.cssText =
                    'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;';
                document.body.appendChild(announcement);
            }

            const el = document.getElementById('filterAnnouncement');
            const categoryName = filter === 'all' ? 'All Projects' : filter.replace(/-/g, ' ');
            el.textContent = `Showing ${count} ${count === 1 ? 'project' : 'projects'} in ${categoryName}`;
        }

        // Keyboard navigation for filter tabs
        const filterContainer = document.querySelector('.portfolio-filters');
        if (filterContainer) {
            filterContainer.addEventListener('keydown', (e) => {
                const btns = Array.from(filterBtns);
                const currentIndex = btns.indexOf(document.activeElement);

                if (currentIndex === -1) return;

                let newIndex;
                if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                    e.preventDefault();
                    newIndex = (currentIndex + 1) % btns.length;
                } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                    e.preventDefault();
                    newIndex = (currentIndex - 1 + btns.length) % btns.length;
                } else if (e.key === 'Home') {
                    e.preventDefault();
                    newIndex = 0;
                } else if (e.key === 'End') {
                    e.preventDefault();
                    newIndex = btns.length - 1;
                }

                if (newIndex !== undefined) {
                    btns[newIndex].focus();
                    btns[newIndex].click();
                }
            });
        }

        // Load More button
        initLoadMore();
    }

    // ================================================================
    // 5b. LOAD MORE FUNCTIONALITY
    // ================================================================
    function initLoadMore() {
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        if (!loadMoreBtn) return;

        let loadCount = 0;
        const maxLoads = 2;

        loadMoreBtn.addEventListener('click', () => {
            loadCount++;

            // Show loading state
            const originalText = loadMoreBtn.innerHTML;
            loadMoreBtn.innerHTML = '<span class="spinner"></span> Loading...';
            loadMoreBtn.disabled = true;

            // Simulate loading new projects
            setTimeout(() => {
                const newProjects = generatePlaceholderProjects(loadCount);

                const grid = document.getElementById('portfolioGrid');
                if (grid) {
                    newProjects.forEach((projectHTML, index) => {
                        const wrapper = document.createElement('div');
                        wrapper.innerHTML = projectHTML.trim();
                        const card = wrapper.firstElementChild;

                        // Set initial hidden state
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        grid.appendChild(card);

                        // Animate in with stagger
                        setTimeout(() => {
                            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, index * 100 + 50);
                    });

                    // Re-init card interactions for new cards
                    initPortfolioCards();
                }

                // Reset button or hide if max loads reached
                if (loadCount >= maxLoads) {
                    loadMoreBtn.innerHTML = '<i class="fas fa-check"></i> All Projects Loaded';
                    loadMoreBtn.disabled = true;
                    loadMoreBtn.style.opacity = '0.6';
                    loadMoreBtn.style.cursor = 'default';
                } else {
                    loadMoreBtn.innerHTML = originalText;
                    loadMoreBtn.disabled = false;
                }

                // Update filter counts
                updateFilterCounts();

                trackEvent('portfolio_load_more', { load_number: loadCount });
            }, 1200);
        });
    }

    function generatePlaceholderProjects(batch) {
        const projects = {
            1: [
                {
                    title: 'Metro Auto Dealers',
                    category: 'web-design',
                    catLabel: 'Web Design',
                    year: '2022',
                    description: 'Modern automotive dealership website with inventory management, finance calculator, and test drive booking system.',
                    result1: '<strong>290%</strong> more test drives',
                    result2: '<strong>₦18M</strong> monthly sales',
                    tags: ['Automotive', 'Booking', 'Inventory'],
                },
                {
                    title: 'Bloom Skincare',
                    category: 'marketing',
                    catLabel: 'Marketing',
                    catClass: 'portfolio-category-green',
                    year: '2022',
                    description: 'Full e-commerce marketing strategy including influencer campaigns, email sequences, and retargeting ads for a beauty brand.',
                    result1: '<strong>5.6x</strong> ROAS',
                    result2: '<strong>₦8M</strong> first quarter',
                    tags: ['E-commerce', 'Influencer', 'Email'],
                },
                {
                    title: 'Summit Church',
                    category: 'web-design',
                    catLabel: 'Web Design',
                    year: '2022',
                    description: 'Community-focused church website with event management, online giving, sermon archives, and member portal.',
                    result1: '<strong>400%</strong> online giving ↑',
                    result2: '<strong>2,000+</strong> active members',
                    tags: ['Non-profit', 'Events', 'Giving'],
                },
            ],
            2: [
                {
                    title: 'Lagos Eats',
                    category: 'branding',
                    catLabel: 'Branding',
                    catClass: 'portfolio-category-purple',
                    year: '2022',
                    description: 'Brand identity and packaging design for a food delivery startup — logo, app design system, rider uniforms, and marketing materials.',
                    result1: '<strong>10K</strong> app downloads',
                    result2: '<strong>4.8★</strong> rating',
                    tags: ['App Design', 'Packaging', 'Identity'],
                },
                {
                    title: 'Dr. Ola Clinic',
                    category: 'web-design',
                    catLabel: 'Web Design',
                    year: '2021',
                    description: 'Healthcare website with appointment scheduling, patient portal, telemedicine integration, and health blog.',
                    result1: '<strong>320%</strong> more appointments',
                    result2: '<strong>92%</strong> patient satisfaction',
                    tags: ['Healthcare', 'Booking', 'Portal'],
                },
                {
                    title: 'Omega Real Estate',
                    category: 'sales-system',
                    catLabel: 'Sales System',
                    catClass: 'portfolio-category-gold',
                    year: '2021',
                    description: 'Complete sales infrastructure for a real estate firm — lead scoring, automated follow-ups, and agent performance tracking.',
                    result1: '<strong>55%</strong> faster closes',
                    result2: '<strong>₦120M</strong> in pipeline',
                    tags: ['Real Estate', 'CRM', 'Automation'],
                },
            ],
        };

        const batchData = projects[batch] || [];

        return batchData.map((p) => {
            return `
                <article class="portfolio-card" data-category="${p.category}">
                    <div class="portfolio-card-image">
                        <div class="portfolio-placeholder" aria-label="${p.title} project preview">
                            <div class="placeholder-browser">
                                <div class="browser-dots">
                                    <span></span><span></span><span></span>
                                </div>
                                <div class="browser-url">${p.title.toLowerCase().replace(/\s+/g, '')}.com</div>
                            </div>
                            <div class="placeholder-page">
                                <div class="ph-nav"></div>
                                <div class="ph-hero">
                                    <div class="ph-text-lg"></div>
                                    <div class="ph-text-sm"></div>
                                    <div class="ph-btn"></div>
                                </div>
                                <div class="ph-cards">
                                    <div class="ph-card"></div>
                                    <div class="ph-card"></div>
                                    <div class="ph-card"></div>
                                </div>
                            </div>
                        </div>
                        <div class="portfolio-card-overlay">
                            <a href="#" class="portfolio-view-btn" aria-label="View ${p.title} case study">
                                <i class="fas fa-arrow-right"></i>
                            </a>
                        </div>
                    </div>
                    <div class="portfolio-card-content">
                        <div class="portfolio-card-meta">
                            <span class="portfolio-category ${p.catClass || ''}">${p.catLabel}</span>
                            <span class="portfolio-date">${p.year}</span>
                        </div>
                        <h3 class="portfolio-card-title">${p.title}</h3>
                        <p class="portfolio-card-description">${p.description}</p>
                        <div class="portfolio-card-results">
                            <div class="result-item">
                                <i class="fas fa-arrow-up" aria-hidden="true"></i>
                                <span>${p.result1}</span>
                            </div>
                            <div class="result-item">
                                <i class="fas fa-arrow-up" aria-hidden="true"></i>
                                <span>${p.result2}</span>
                            </div>
                        </div>
                        <div class="portfolio-card-tags">
                            ${p.tags.map((t) => `<span class="tag">${t}</span>`).join('')}
                        </div>
                        <a href="#" class="portfolio-card-link">
                            View Case Study <i class="fas fa-arrow-right"></i>
                        </a>
                    </div>
                </article>
            `;
        });
    }

    function updateFilterCounts() {
        const allCards = document.querySelectorAll('.portfolio-card');
        const filterBtns = document.querySelectorAll('.filter-btn');

        const counts = { all: allCards.length };

        allCards.forEach((card) => {
            const cat = card.dataset.category;
            if (cat) {
                counts[cat] = (counts[cat] || 0) + 1;
            }
        });

        filterBtns.forEach((btn) => {
            const filter = btn.dataset.filter;
            const countEl = btn.querySelector('.filter-count');
            if (countEl && counts[filter] !== undefined) {
                countEl.textContent = counts[filter];
            } else if (countEl && filter === 'all') {
                countEl.textContent = counts.all;
            }
        });
    }

    // ================================================================
    // 6. BACK TO TOP
    // ================================================================
    function initBackToTop() {
        const btn = document.getElementById('backToTop');
        if (!btn) return;

        window.addEventListener(
            'scroll',
            throttle(() => {
                if (window.pageYOffset > 600) {
                    btn.classList.add('visible');
                } else {
                    btn.classList.remove('visible');
                }
            }, 200),
            { passive: true }
        );

        btn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
            });

            trackEvent('back_to_top_click');
        });
    }

    // ================================================================
    // 7. CONTACT FORM
    // ================================================================
    function initContactForm() {
        const form = document.getElementById('projectForm');
        if (!form) return;

        const fields = form.querySelectorAll('input, textarea, select');

        // ── Real-time validation ──
        fields.forEach((field) => {
            // Clear error on focus
            field.addEventListener('focus', () => clearFieldError(field));

            // Validate on blur
            field.addEventListener('blur', () => {
                if (field.value.trim()) validateField(field);
            });

            // Live email validation
            if (field.type === 'email') {
                field.addEventListener(
                    'input',
                    debounce(() => {
                        if (field.value.length > 5) validateField(field);
                    }, 500)
                );
            }

            // Phone formatting
            if (field.type === 'tel') {
                field.addEventListener('input', () => formatPhoneNumber(field));
            }
        });

        // ── Form submission ──
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Validate all required fields
            let isValid = true;
            const requiredFields = form.querySelectorAll('[required]');

            requiredFields.forEach((field) => {
                if (!validateField(field)) {
                    isValid = false;
                }
            });

            if (!isValid) {
                const firstError = form.querySelector('.error');
                if (firstError) {
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    firstError.focus();
                }
                return;
            }

            // Show loading state
            const submitBtn = form.querySelector('[type="submit"]');
            const originalHTML = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span class="spinner"></span> Sending...';
            submitBtn.disabled = true;

            try {
                // Collect form data
                const formData = new FormData(form);
                const data = Object.fromEntries(formData.entries());
                data.timestamp = new Date().toISOString();
                data.pageUrl = window.location.href;
                data.source = 'portfolio_page';

                // Simulate API call (replace with real endpoint)
                await simulateSubmission(data);

                // Show success
                showFormSuccess(form);

                trackEvent('project_form_submit', {
                    service: data.service,
                    budget: data.budget,
                });
            } catch (error) {
                console.error('Form submission error:', error);

                submitBtn.innerHTML = originalHTML;
                submitBtn.disabled = false;

                showFormError(form, 'Something went wrong. Please try again or email us directly at hello@adspire.ng');
            }
        });
    }

    function validateField(field) {
        const value = field.value.trim();
        let errorMessage = '';

        // Required check
        if (field.required && !value) {
            errorMessage = `${getFieldLabel(field)} is required`;
        }
        // Type-specific validation
        else if (value) {
            if (field.type === 'email' && !isValidEmail(value)) {
                errorMessage = 'Please enter a valid email address';
            } else if (field.type === 'tel' && value.length > 0 && !isValidPhone(value)) {
                errorMessage = 'Please enter a valid phone number';
            } else if (field.minLength && value.length < field.minLength) {
                errorMessage = `${getFieldLabel(field)} must be at least ${field.minLength} characters`;
            }
        }

        if (errorMessage) {
            showFieldError(field, errorMessage);
            return false;
        } else {
            clearFieldError(field);
            if (value) field.classList.add('success');
            return true;
        }
    }

    function showFieldError(field, message) {
        clearFieldError(field);
        field.classList.add('error');
        field.classList.remove('success');
        field.setAttribute('aria-invalid', 'true');

        const errorEl = document.createElement('span');
        errorEl.classList.add('field-error');
        errorEl.textContent = message;
        errorEl.setAttribute('role', 'alert');
        errorEl.id = field.id + '-error';
        field.setAttribute('aria-describedby', errorEl.id);

        field.parentElement.appendChild(errorEl);
    }

    function clearFieldError(field) {
        const existing = field.parentElement?.querySelector('.field-error');
        if (existing) existing.remove();
        field.classList.remove('error');
        field.removeAttribute('aria-invalid');
        field.removeAttribute('aria-describedby');
    }

    function getFieldLabel(field) {
        const label = document.querySelector(`label[for="${field.id}"]`);
        return label?.textContent?.replace('*', '').trim() || field.placeholder || field.name || 'This field';
    }

    function formatPhoneNumber(input) {
        let value = input.value.replace(/\D/g, '');

        if (value.startsWith('0') && value.length <= 11) {
            value = value.replace(/(\d{4})(\d{3})(\d{4})/, '$1 $2 $3');
        } else if (value.startsWith('234')) {
            value = '+' + value.replace(/(\d{3})(\d{3})(\d{3})(\d{4})/, '$1 $2 $3 $4');
        }

        input.value = value;
    }

    function showFormSuccess(form) {
        const wrapper = form.closest('.portfolio-cta-form-wrapper');
        if (!wrapper) return;

        wrapper.innerHTML = `
            <div class="form-success" style="padding:clamp(32px,8vw,60px) clamp(20px,5vw,40px);">
                <div class="success-icon">
                    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" width="64" height="64">
                        <circle cx="32" cy="32" r="30" fill="#10B981" opacity="0.15"/>
                        <circle cx="32" cy="32" r="22" fill="#10B981"/>
                        <path d="M22 32L29 39L42 25" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </div>
                <h3 style="color:var(--navy);font-size:var(--text-2xl);margin-bottom:var(--space-3);">
                    Project Brief Received! 🎉
                </h3>
                <p style="color:var(--gray-600);font-size:var(--text-base);margin-bottom:var(--space-5);max-width:400px;margin-left:auto;margin-right:auto;">
                    Thank you for reaching out. We'll review your brief and get back to you within 24 hours with next steps.
                </p>
                <div style="display:flex;flex-direction:column;gap:var(--space-2);align-items:center;font-size:var(--text-sm);color:var(--gray-500);">
                    <span><i class="fas fa-envelope" style="color:var(--primary);margin-right:6px;"></i> Check your inbox for a confirmation email</span>
                    <span><i class="fas fa-calendar" style="color:var(--gold);margin-right:6px;"></i> Expect a call within 1 business day</span>
                </div>
                <div style="margin-top:var(--space-8);">
                    <a href="#portfolio" class="btn btn-primary">
                        <i class="fas fa-th-large"></i> Keep Browsing Our Work
                    </a>
                </div>
            </div>
        `;

        // Scroll to success message
        wrapper.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function showFormError(form, message) {
        const existing = form.querySelector('.form-error-banner');
        if (existing) existing.remove();

        const errorEl = document.createElement('div');
        errorEl.classList.add('form-error-banner');
        errorEl.setAttribute('role', 'alert');
        errorEl.style.cssText = `
            background: #FEF2F2;
            border: 1px solid #FECACA;
            border-radius: var(--radius-md);
            padding: var(--space-3) var(--space-4);
            margin-bottom: var(--space-5);
            font-size: var(--text-sm);
            color: #991B1B;
            display: flex;
            align-items: center;
            gap: var(--space-2);
        `;
        errorEl.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;

        form.insertBefore(errorEl, form.firstElementChild);

        setTimeout(() => {
            errorEl.style.transition = 'opacity 0.3s ease';
            errorEl.style.opacity = '0';
            setTimeout(() => errorEl.remove(), 300);
        }, 6000);
    }

    async function simulateSubmission(data) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // 95% success rate simulation
                if (Math.random() > 0.05) {
                    console.log('[Adspire] Form submitted:', data);
                    resolve({ success: true });
                } else {
                    reject(new Error('Network error'));
                }
            }, 1500);
        });
    }

    // ================================================================
    // 8. PROCESS STEP HOVER EFFECTS
    // ================================================================
    function initProcessSteps() {
        const steps = document.querySelectorAll('.process-step');
        if (!steps.length || prefersReducedMotion) return;

        steps.forEach((step) => {
            const icon = step.querySelector('.process-step-icon');
            const number = step.querySelector('.process-step-number span');

            step.addEventListener('mouseenter', () => {
                if (icon) {
                    icon.style.transition = 'transform 0.3s ease, background 0.3s ease';
                    icon.style.transform = 'scale(1.1)';
                    icon.style.background = 'rgba(255,255,255,0.15)';
                }
                if (number) {
                    number.style.transition = 'transform 0.3s ease, background 0.3s ease';
                    number.style.transform = 'scale(1.1)';
                    number.style.background = 'rgba(245,158,11,0.3)';
                }
            });

            step.addEventListener('mouseleave', () => {
                if (icon) {
                    icon.style.transform = 'scale(1)';
                    icon.style.background = 'rgba(255,255,255,0.08)';
                }
                if (number) {
                    number.style.transform = 'scale(1)';
                    number.style.background = 'rgba(245,158,11,0.15)';
                }
            });
        });
    }

    // ================================================================
    // 9. PORTFOLIO CARD INTERACTIONS
    // ================================================================
    function initPortfolioCards() {
        const cards = document.querySelectorAll('.portfolio-card');
        if (!cards.length) return;

        cards.forEach((card) => {
            // Skip if already initialized
            if (card.dataset.initialized) return;
            card.dataset.initialized = 'true';

            const image = card.querySelector('.portfolio-card-image');
            const overlay = card.querySelector('.portfolio-card-overlay');
            const viewBtn = card.querySelector('.portfolio-view-btn');

            // Touch device: toggle overlay on tap
            if ('ontouchstart' in window && image && overlay) {
                let touchTimeout;

                image.addEventListener(
                    'touchstart',
                    (e) => {
                        // Prevent ghost clicks
                        touchTimeout = setTimeout(() => {
                            const isVisible = overlay.style.opacity === '1';

                            // Hide all other overlays first
                            document.querySelectorAll('.portfolio-card-overlay').forEach((o) => {
                                o.style.opacity = '0';
                            });

                            if (!isVisible) {
                                overlay.style.opacity = '1';
                            }
                        }, 50);
                    },
                    { passive: true }
                );
            }

            // Track case study clicks
            const caseStudyLink = card.querySelector('.portfolio-card-link');
            if (caseStudyLink) {
                caseStudyLink.addEventListener('click', (e) => {
                    const title = card.querySelector('.portfolio-card-title')?.textContent || 'Unknown';
                    const category = card.dataset.category || 'unknown';

                    trackEvent('case_study_click', {
                        project_title: title,
                        project_category: category,
                    });
                });
            }

            // Keyboard: show overlay on focus
            if (viewBtn) {
                viewBtn.addEventListener('focus', () => {
                    if (overlay) overlay.style.opacity = '1';
                });
                viewBtn.addEventListener('blur', () => {
                    if (overlay) overlay.style.opacity = '';
                });
            }
        });
    }

    // ================================================================
    // 10. TESTIMONIAL CARD INTERACTIONS
    // ================================================================
    function initTestimonialCards() {
        const cards = document.querySelectorAll('.testimonial-masonry-card');
        if (!cards.length || prefersReducedMotion) return;

        cards.forEach((card) => {
            // Subtle tilt effect on hover
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * -2;
                const rotateY = ((x - centerX) / centerX) * 2;

                card.style.transform = `translateY(-4px) perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
                card.style.transition = 'transform 0.4s ease';

                setTimeout(() => {
                    card.style.transition = '';
                }, 400);
            });
        });
    }

    // ================================================================
    // 11. SMOOTH SCROLL
    // ================================================================
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            anchor.addEventListener('click', function (e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;

                const target = document.querySelector(targetId);
                if (target) {
                    e.preventDefault();

                    const navbar = document.getElementById('navbar');
                    const navHeight = navbar?.offsetHeight || 80;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: prefersReducedMotion ? 'auto' : 'smooth',
                    });

                    // Update URL without jumping
                    if (history.pushState) {
                        history.pushState(null, null, targetId);
                    }

                    // Set focus to target for accessibility
                    target.setAttribute('tabindex', '-1');
                    target.focus({ preventScroll: true });
                }
            });
        });
    }

    // ================================================================
    // 12. LAZY IMAGES
    // ================================================================
    function initLazyImages() {
        const images = document.querySelectorAll('img[data-src]');
        if (!images.length) return;

        if ('IntersectionObserver' in window) {
            const imgObserver = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            const img = entry.target;
                            img.src = img.dataset.src;
                            if (img.dataset.srcset) img.srcset = img.dataset.srcset;
                            img.removeAttribute('data-src');
                            img.removeAttribute('data-srcset');
                            img.classList.add('loaded');
                            imgObserver.unobserve(img);
                        }
                    });
                },
                { rootMargin: '50px 0px', threshold: 0.01 }
            );

            images.forEach((img) => imgObserver.observe(img));
        } else {
            // Fallback
            images.forEach((img) => {
                img.src = img.dataset.src;
                if (img.dataset.srcset) img.srcset = img.dataset.srcset;
                img.classList.add('loaded');
            });
        }
    }

    // ================================================================
    // 13. UTILITIES
    // ================================================================

    /**
     * Throttle — limits function execution to once per `limit` ms
     */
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

    /**
     * Debounce — delays function execution until `wait` ms after last call
     */
    function debounce(func, wait) {
        let timeout;
        return function (...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    }

    /**
     * Delay — Promise-based setTimeout
     */
    function delay(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }

    /**
     * Email validation
     */
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    /**
     * Phone validation
     */
    function isValidPhone(phone) {
        const cleaned = phone.replace(/\D/g, '');
        return cleaned.length >= 10 && cleaned.length <= 15;
    }

    /**
     * Shake element (validation feedback)
     */
    function shakeElement(el) {
        el.classList.add('shake');
        setTimeout(() => el.classList.remove('shake'), 600);
    }

    // ================================================================
    // 14. ANALYTICS & ERROR HANDLING
    // ================================================================

    /**
     * Track events — GA4, GTM, FB Pixel compatible
     */
    function trackEvent(eventName, params = {}) {
        // Google Analytics 4
        if (typeof gtag !== 'undefined') {
            gtag('event', eventName, params);
        }

        // Google Tag Manager
        if (typeof dataLayer !== 'undefined') {
            dataLayer.push({ event: eventName, ...params });
        }

        // Facebook Pixel
        if (typeof fbq !== 'undefined') {
            fbq('trackCustom', eventName, params);
        }

        // Dev logging
        if (['localhost', '127.0.0.1'].includes(window.location.hostname)) {
            console.log(
                '%c[Adspire Analytics]',
                'color:#3B82F6;font-weight:bold;',
                eventName,
                params
            );
        }
    }

    // Track how far users scroll on the page
    function initScrollDepthTracking() {
        const thresholds = [25, 50, 75, 100];
        const triggered = new Set();

        window.addEventListener(
            'scroll',
            throttle(() => {
                const scrollPct =
                    (window.pageYOffset / (document.body.scrollHeight - window.innerHeight)) * 100;

                thresholds.forEach((threshold) => {
                    if (scrollPct >= threshold && !triggered.has(threshold)) {
                        triggered.add(threshold);
                        trackEvent('scroll_depth', { depth: threshold + '%', page: 'portfolio' });
                    }
                });
            }, 500),
            { passive: true }
        );
    }

    initScrollDepthTracking();

    // Track time on page
    function initTimeTracking() {
        const intervals = [30, 60, 120, 300]; // seconds
        const triggered = new Set();

        const startTime = Date.now();

        setInterval(() => {
            const elapsed = Math.floor((Date.now() - startTime) / 1000);

            intervals.forEach((seconds) => {
                if (elapsed >= seconds && !triggered.has(seconds)) {
                    triggered.add(seconds);
                    trackEvent('time_on_page', { seconds, page: 'portfolio' });
                }
            });
        }, 5000);
    }

    initTimeTracking();

    // Global error handler
    window.addEventListener('error', (e) => {
        console.error('[Adspire Error]:', e.message, `(${e.filename}:${e.lineno})`);
        trackEvent('js_error', {
            message: e.message,
            source: e.filename,
            line: e.lineno,
            page: 'portfolio',
        });
    });

    window.addEventListener('unhandledrejection', (e) => {
        console.error('[Adspire Promise Error]:', e.reason);
        trackEvent('js_promise_error', {
            reason: String(e.reason),
            page: 'portfolio',
        });
    });

    // ================================================================
    // 15. PUBLIC API
    // ================================================================
    window.AdspirePortfolio = {
        version: '2.0.0',
        author: 'Dada Sunday Ifeoluwa',

        // Utility methods
        trackEvent,

        // Navigation
        scrollTo(sectionId) {
            const section = document.getElementById(sectionId);
            if (!section) return;

            const navHeight = document.getElementById('navbar')?.offsetHeight || 80;
            window.scrollTo({
                top: section.getBoundingClientRect().top + window.pageYOffset - navHeight,
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
            });
        },

        // Filter portfolio
        filterBy(category) {
            const btn = document.querySelector(`.filter-btn[data-filter="${category}"]`);
            if (btn) btn.click();
        },

        // Get current filter
        getActiveFilter() {
            const active = document.querySelector('.filter-btn.active');
            return active?.dataset.filter || 'all';
        },

        // Get project count
        getProjectCount(category = 'all') {
            if (category === 'all') {
                return document.querySelectorAll('.portfolio-card').length;
            }
            return document.querySelectorAll(`.portfolio-card[data-category="${category}"]`).length;
        },

        // Re-initialize (e.g., after AJAX)
        refresh() {
            initPortfolioCards();
            initScrollAnimations();
            initCounters();
            updateFilterCounts();
        },
    };

    // ================================================================
    // CONSOLE BRANDING
    // ================================================================
    console.log(
        '%c🚀 ADSPIRE PORTFOLIO%c v2.0.0\n%cBuilt with ❤️ by Dada Sunday Ifeoluwa\nhttps://adspire.ng/portfolio',
        'background:#1E3A5F;color:#F59E0B;font-size:18px;font-weight:900;padding:8px 16px;border-radius:6px 0 0 6px;',
        'background:#F59E0B;color:#1E3A5F;font-size:18px;font-weight:900;padding:8px 16px;border-radius:0 6px 6px 0;',
        'color:#6B7280;font-size:11px;line-height:1.8;'
    );
}); // ── End DOMContentLoaded ──