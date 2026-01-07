/* =====================================================
   JFK Essay Website - Interactive JavaScript
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all features
    initThemeToggle();
    initLanguageSwitcher();
    initScrollAnimations();
    initSmoothScrolling();
});

/* =====================================================
   Theme Toggle (Dark/Light Mode)
   ===================================================== */
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    
    // Check for saved preference or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
        html.setAttribute('data-theme', savedTheme);
    } else if (systemPrefersDark) {
        html.setAttribute('data-theme', 'dark');
    }
    
    // Toggle theme on click
    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Add subtle animation
        themeToggle.style.transform = 'scale(0.9)';
        setTimeout(() => {
            themeToggle.style.transform = 'scale(1)';
        }, 150);
    });
}

/* =====================================================
   Language Switcher
   ===================================================== */
function initLanguageSwitcher() {
    const langSwitcher = document.getElementById('langSwitcher');
    const html = document.documentElement;
    
    // Load saved language or detect browser language
    const savedLang = localStorage.getItem('language');
    const browserLang = navigator.language.substring(0, 2);
    const supportedLangs = ['en', 'ar', 'fr', 'es', 'de', 'it', 'pt', 'tr', 'zh', 'ja'];
    
    let currentLang = 'en';
    if (savedLang && supportedLangs.includes(savedLang)) {
        currentLang = savedLang;
    } else if (supportedLangs.includes(browserLang)) {
        currentLang = browserLang;
    }
    
    // Set initial language
    langSwitcher.value = currentLang;
    applyTranslations(currentLang);
    updateDocumentDirection(currentLang);
    
    // Handle language change
    langSwitcher.addEventListener('change', (e) => {
        const newLang = e.target.value;
        localStorage.setItem('language', newLang);
        applyTranslations(newLang);
        updateDocumentDirection(newLang);
    });
}

function updateDocumentDirection(lang) {
    const html = document.documentElement;
    const rtlLanguages = ['ar'];
    
    if (rtlLanguages.includes(lang)) {
        html.setAttribute('dir', 'rtl');
        html.setAttribute('lang', lang);
    } else {
        html.setAttribute('dir', 'ltr');
        html.setAttribute('lang', lang);
    }
}

function applyTranslations(lang) {
    if (!window.translations || !window.translations[lang]) {
        console.warn(`Translations for ${lang} not found, falling back to English`);
        lang = 'en';
    }
    
    const trans = window.translations[lang];
    
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (trans[key]) {
            element.textContent = trans[key];
        }
    });
    
    // Update document title
    if (trans.page_title) {
        document.title = trans.page_title;
    }
}

/* =====================================================
   Scroll Animations
   ===================================================== */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: unobserve after animation
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

/* =====================================================
   Smooth Scrolling
   ===================================================== */
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const navHeight = document.querySelector('.top-nav').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* =====================================================
   Utility Functions
   ===================================================== */

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Update nav background on scroll
window.addEventListener('scroll', debounce(() => {
    const nav = document.querySelector('.top-nav');
    if (window.scrollY > 50) {
        nav.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        nav.style.boxShadow = 'none';
    }
}, 10));
