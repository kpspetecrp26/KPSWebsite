const buttons = document.querySelectorAll('.lang-btn');

function applyLanguage(lang) {
    document.documentElement.lang = lang === 'kn' ? 'kn' : 'en';
    document.body.classList.toggle('lang-kn', lang === 'kn');

    document.querySelectorAll('[data-en][data-kn]').forEach(el => {
        el.textContent = el.dataset[lang];
    });

    buttons.forEach(b => {
        b.classList.toggle('active', b.dataset.lang === lang);
    });

    try {
        localStorage.setItem('kps-site-language', lang);
    } catch (e) {}
}

let currentLanguage = 'en';

try {
    currentLanguage = localStorage.getItem('kps-site-language') || 'en';
} catch (e) {}

applyLanguage(currentLanguage);

buttons.forEach(b => {
    b.addEventListener('click', () => applyLanguage(b.dataset.lang));
});

const menuButton = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuButton && mainNav) {
    menuButton.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('open');
        menuButton.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => {
            mainNav.classList.remove('open');
            menuButton.setAttribute('aria-expanded', 'false');
        });
    });
}

const lightbox = document.getElementById('lightbox');

if (lightbox) {
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            lightbox.querySelector('img').src = item.dataset.full;
            lightbox.classList.add('open');
            lightbox.setAttribute('aria-hidden', 'false');
        });
    });

    lightbox.querySelector('.lightbox-close').addEventListener('click', () => {
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
    });

    lightbox.addEventListener('click', e => {
        if (e.target === lightbox) {
            lightbox.classList.remove('open');
            lightbox.setAttribute('aria-hidden', 'true');
        }
    });
}

document.querySelectorAll('.back-top').forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});



/* =========================================
   ACHIEVEMENT SECTIONS – SINGLE SECTION VIEW
========================================= */

const achievementButtons = document.querySelectorAll(
    '.academic-toggle-btn[aria-controls]'
);

achievementButtons.forEach(button => {

    button.addEventListener('click', function () {

        const targetId = this.getAttribute('aria-controls');
        const targetSection = document.getElementById(targetId);

        if (!targetSection) return;

        // Close all achievement sections
        document.querySelectorAll('.academic-students-section').forEach(section => {
            section.hidden = true;
        });

        // Reset all buttons
        achievementButtons.forEach(btn => {
            btn.setAttribute('aria-expanded', 'false');
        });

        // Always open the selected section
        targetSection.hidden = false;
        this.setAttribute('aria-expanded', 'true');

        targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });

    });

});


/* =========================================
   SDMC MEMBERS POPUP - ADDITIONAL CODE ONLY
========================================= */

(() => {

    const modal = document.getElementById('sdmcModal');
    const openButton = document.getElementById('sdmcOpenBtn');
    const closeButton = document.getElementById('sdmcCloseBtn');

    if (!modal || !openButton || !closeButton) return;

    const panel = modal.querySelector('.sdmc-modal-panel');

    let previousFocus = null;

    // Open popup
    function openModal() {

        previousFocus = document.activeElement;

        modal.hidden = false;
        modal.setAttribute('aria-hidden', 'false');

        document.body.classList.add('sdmc-modal-open');

        closeButton.focus();
    }

    // Close popup
    function closeModal() {

        modal.hidden = true;
        modal.setAttribute('aria-hidden', 'true');

        document.body.classList.remove('sdmc-modal-open');

        if (previousFocus) {
            previousFocus.focus();
        }
    }

    // Open button
    openButton.addEventListener('click', openModal);

    // Close button
    closeButton.addEventListener('click', closeModal);

    // Close when clicking outside the popup
    modal.addEventListener('click', event => {

        if (event.target === modal) {
            closeModal();
        }

    });

    // Escape key and keyboard focus management
    document.addEventListener('keydown', event => {

        if (modal.hidden) return;

        if (event.key === 'Escape') {
            closeModal();
            return;
        }

        // Keep keyboard focus inside popup
        if (event.key === 'Tab' && panel) {

            const focusable = panel.querySelectorAll(
                'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );

            if (!focusable.length) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {

                event.preventDefault();
                last.focus();

            } else if (!event.shiftKey && document.activeElement === last) {

                event.preventDefault();
                first.focus();

            }
        }

    });

})();


// Leadership message popups
document.addEventListener("DOMContentLoaded", function () {

    const popupConfigs = [
        {
            openId: "presidentMessageOpenBtn",
            modalId: "presidentMessageModal"
        },
        {
            openId: "headmistressMessageOpenBtn",
            modalId: "headmistressMessageModal"
        }
    ];

    popupConfigs.forEach(function (config) {

        const openBtn = document.getElementById(config.openId);
        const modal = document.getElementById(config.modalId);

        if (!openBtn || !modal) return;

        const panel = modal.querySelector(".sdmc-modal-panel");
        const closeBtn = modal.querySelector(".sdmc-close-button");

        function openPopup() {
            modal.hidden = false;
            modal.setAttribute("aria-hidden", "false");
            document.body.classList.add("sdmc-modal-open");
            closeBtn.focus();
        }

        function closePopup() {
            modal.hidden = true;
            modal.setAttribute("aria-hidden", "true");
            document.body.classList.remove("sdmc-modal-open");
            openBtn.focus();
        }

        openBtn.addEventListener("click", openPopup);
        closeBtn.addEventListener("click", closePopup);

        modal.addEventListener("click", function (e) {
            if (e.target === modal) {
                closePopup();
            }
        });

        document.addEventListener("keydown", function (e) {
            if (modal.hidden) return;

            if (e.key === "Escape") {
                closePopup();
            }

            if (e.key === "Tab") {
                const focusable = panel.querySelectorAll(
                    'button, a, input, textarea, select, [tabindex]:not([tabindex="-1"])'
                );

                const first = focusable[0];
                const last = focusable[focusable.length - 1];

                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });

    });

});

