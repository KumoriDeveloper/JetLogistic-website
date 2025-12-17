document.addEventListener('DOMContentLoaded', function() {
    Preloader.init();
    Navigation.init();
    Animations.init();
    CounterAnimation.init();
    Forms.init();
    SmoothScroll.init();
});

const Preloader = {
    init() {
        const preloader = document.getElementById('preloader');
        if (!preloader) return;

        window.addEventListener('load', () => {
            setTimeout(() => {
                preloader.classList.add('hidden');
                document.body.style.overflow = 'auto';
            }, 800);
        });
    }
};

const Navigation = {
    navbar: null,
    scrollThreshold: 50,

    init() {
        this.navbar = document.querySelector('.navbar');
        if (!this.navbar) return;

        this.handleScroll();
        window.addEventListener('scroll', () => this.handleScroll());
        this.setupActiveLink();
    },

    handleScroll() {
        if (window.scrollY > this.scrollThreshold) {
            this.navbar.classList.add('scrolled');
        } else {
            this.navbar.classList.remove('scrolled');
        }
    },

    setupActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

        window.addEventListener('scroll', () => {
            let current = '';
            const scrollPos = window.scrollY + 200;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;

                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });
    }
};

const Animations = {
    elements: null,
    observer: null,

    init() {
        this.elements = document.querySelectorAll('[data-animate]');
        if (!this.elements.length) return;

        this.setupObserver();
        this.observeElements();
    },

    setupObserver() {
        const options = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = entry.target.dataset.delay || 0;
                    setTimeout(() => {
                        entry.target.classList.add('animated');
                    }, delay);
                    this.observer.unobserve(entry.target);
                }
            });
        }, options);
    },

    observeElements() {
        this.elements.forEach(element => {
            this.observer.observe(element);
        });
    }
};

const CounterAnimation = {
    counters: null,
    animated: new Set(),

    init() {
        this.counters = document.querySelectorAll('[data-count]');
        if (!this.counters.length) return;

        this.setupObserver();
    },

    setupObserver() {
        const options = {
            root: null,
            rootMargin: '0px',
            threshold: 0.5
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.animated.has(entry.target)) {
                    this.animated.add(entry.target);
                    this.animateCounter(entry.target);
                }
            });
        }, options);

        this.counters.forEach(counter => observer.observe(counter));
    },

    animateCounter(element) {
        const target = parseInt(element.dataset.count);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };

        requestAnimationFrame(updateCounter);
    }
};

const Forms = {
    init() {
        this.setupQuickCalcForm();
        this.setupContactForm();
        this.setupInputAnimations();
    },

    setupQuickCalcForm() {
        const form = document.getElementById('quickCalcForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmit(form, 'Расчёт');
        });
    },

    setupContactForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmit(form, 'Заявка');
        });
    },

    handleFormSubmit(form, type) {
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Отправка...';
        btn.disabled = true;

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;

            const modal = new bootstrap.Modal(document.getElementById('successModal'));
            modal.show();

            form.reset();

            console.log(`${type} отправлен:`, new FormData(form));
        }, 1500);
    },

    setupInputAnimations() {
        const inputs = document.querySelectorAll('.form-control, .form-select');
        
        inputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.classList.add('focused');
            });

            input.addEventListener('blur', function() {
                this.parentElement.classList.remove('focused');
            });
        });
    }
};

const SmoothScroll = {
    init() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href === '#') return;

                const target = document.querySelector(href);
                if (!target) return;

                e.preventDefault();

                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                    if (bsCollapse) bsCollapse.hide();
                }

                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            });
        });
    }
};

const Parallax = {
    init() {
        const orbs = document.querySelectorAll('.gradient-orb');
        if (!orbs.length) return;

        window.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;

            orbs.forEach((orb, index) => {
                const speed = (index + 1) * 20;
                orb.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
            });
        });
    }
};

window.addEventListener('load', () => {
    Parallax.init();
});

const PhoneFormatter = {
    init() {
        const phoneInputs = document.querySelectorAll('input[type="tel"]');
        
        phoneInputs.forEach(input => {
            input.addEventListener('input', (e) => {
                let value = e.target.value.replace(/\D/g, '');
                
                if (value.length > 0) {
                    if (value[0] === '7' || value[0] === '8') {
                        value = value.substring(1);
                    }
                    
                    let formatted = '+7';
                    if (value.length > 0) formatted += ' (' + value.substring(0, 3);
                    if (value.length > 3) formatted += ') ' + value.substring(3, 6);
                    if (value.length > 6) formatted += '-' + value.substring(6, 8);
                    if (value.length > 8) formatted += '-' + value.substring(8, 10);
                    
                    e.target.value = formatted;
                }
            });
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    PhoneFormatter.init();
});

const CityAutocomplete = {
    cities: [
        'Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 'Казань',
        'Нижний Новгород', 'Челябинск', 'Самара', 'Омск', 'Ростов-на-Дону',
        'Уфа', 'Красноярск', 'Воронеж', 'Пермь', 'Волгоград', 'Краснодар',
        'Саратов', 'Тюмень', 'Тольятти', 'Ижевск', 'Барнаул', 'Ульяновск',
        'Иркутск', 'Хабаровск', 'Ярославль', 'Владивосток', 'Махачкала',
        'Томск', 'Оренбург', 'Кемерово', 'Новокузнецк', 'Рязань', 'Астрахань'
    ],

    init() {
        const cityInputs = document.querySelectorAll('#cityFrom, #cityTo');
        
        cityInputs.forEach(input => {
            this.setupAutocomplete(input);
        });
    },

    setupAutocomplete(input) {
        const wrapper = document.createElement('div');
        wrapper.className = 'autocomplete-wrapper';
        wrapper.style.position = 'relative';
        
        input.parentNode.insertBefore(wrapper, input);
        wrapper.appendChild(input);

        const dropdown = document.createElement('div');
        dropdown.className = 'autocomplete-dropdown';
        dropdown.style.cssText = `
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: var(--color-primary);
            border: 1px solid var(--color-border);
            border-radius: 8px;
            margin-top: 5px;
            max-height: 200px;
            overflow-y: auto;
            z-index: 100;
            display: none;
        `;
        wrapper.appendChild(dropdown);

        input.addEventListener('input', () => {
            const value = input.value.toLowerCase();
            if (value.length < 2) {
                dropdown.style.display = 'none';
                return;
            }

            const matches = this.cities.filter(city => 
                city.toLowerCase().includes(value)
            ).slice(0, 5);

            if (matches.length === 0) {
                dropdown.style.display = 'none';
                return;
            }

            dropdown.innerHTML = matches.map(city => `
                <div class="autocomplete-item" style="
                    padding: 12px 15px;
                    cursor: pointer;
                    border-bottom: 1px solid var(--color-border);
                    transition: background 0.2s;
                ">${city}</div>
            `).join('');

            dropdown.style.display = 'block';

            dropdown.querySelectorAll('.autocomplete-item').forEach(item => {
                item.addEventListener('click', () => {
                    input.value = item.textContent;
                    dropdown.style.display = 'none';
                });

                item.addEventListener('mouseenter', () => {
                    item.style.background = 'var(--color-accent-light)';
                });

                item.addEventListener('mouseleave', () => {
                    item.style.background = 'transparent';
                });
            });
        });

        document.addEventListener('click', (e) => {
            if (!wrapper.contains(e.target)) {
                dropdown.style.display = 'none';
            }
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    CityAutocomplete.init();
});

const TypingEffect = {
    init() {
        const heroTitle = document.querySelector('.hero-title');
        if (!heroTitle) return;

        const gradientText = heroTitle.querySelector('.gradient-text');
        if (gradientText) {
            gradientText.style.position = 'relative';
        }
    }
};

window.addEventListener('load', () => {
    TypingEffect.init();
});

const MapAnimation = {
    init() {
        const mapSvg = document.querySelector('.map-svg');
        if (!mapSvg) return;

        const cityPoints = mapSvg.querySelectorAll('.city-point');
        
        cityPoints.forEach(point => {
            point.style.cursor = 'pointer';
            point.style.transition = 'all 0.3s ease';

            point.addEventListener('mouseenter', () => {
                point.setAttribute('r', '12');
            });

            point.addEventListener('mouseleave', () => {
                point.setAttribute('r', point.classList.contains('main-city') ? '8' : '6');
            });
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    MapAnimation.init();
});

const TiltEffect = {
    init() {
        const cards = document.querySelectorAll('.service-card, .advantage-card, .testimonial-card');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    TiltEffect.init();
});

const BackToTop = {
    button: null,

    init() {
        this.createButton();
        this.setupEvents();
    },

    createButton() {
        this.button = document.createElement('button');
        this.button.innerHTML = '<i class="bi bi-arrow-up"></i>';
        this.button.className = 'back-to-top';
        this.button.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: var(--color-accent);
            color: white;
            border: none;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 1000;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.25rem;
            box-shadow: 0 5px 20px rgba(255, 107, 53, 0.3);
        `;
        document.body.appendChild(this.button);
    },

    setupEvents() {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                this.button.style.opacity = '1';
                this.button.style.visibility = 'visible';
            } else {
                this.button.style.opacity = '0';
                this.button.style.visibility = 'hidden';
            }
        });

        this.button.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        this.button.addEventListener('mouseenter', () => {
            this.button.style.transform = 'scale(1.1)';
        });

        this.button.addEventListener('mouseleave', () => {
            this.button.style.transform = 'scale(1)';
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    BackToTop.init();
});

const LazyLoader = {
    init() {
        const images = document.querySelectorAll('img[data-src]');
        if (!images.length) return;

        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }
};

document.addEventListener('DOMContentLoaded', () => {
    LazyLoader.init();
});
