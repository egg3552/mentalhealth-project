document.documentElement.classList.add('js-enabled');

const navToggle = document.querySelector('.nav-toggle');
const primaryNavigation = document.querySelector('#primary-navigation');

function setNavigation(open) {
    navToggle.setAttribute('aria-expanded', String(open));
    primaryNavigation.dataset.open = String(open);
}

navToggle?.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    setNavigation(!isOpen);
});

primaryNavigation?.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
        setNavigation(false);
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navToggle?.getAttribute('aria-expanded') === 'true') {
        setNavigation(false);
        navToggle.focus();
    }
});

const currentYear = document.querySelector('#current-year');
if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
