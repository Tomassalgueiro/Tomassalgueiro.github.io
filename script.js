const track = document.querySelector('.track');
const screens = [...document.querySelectorAll('.screen')];
const views = screens.map((s) => s.dataset.view);
const barLinks = document.querySelectorAll('.bar-links a');

const SLIDE_MS = 900; // keep in sync with --slide in style.css

let current = null;

function resetPageScroll() {
    // Browsers may jump to a #hash target even with overflow hidden; undo that.
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
}

function go(view, { push = true, animate = true } = {}) {
    if (!views.includes(view)) view = 'home';
    if (view === current) return;

    const index = views.indexOf(view);

    track.classList.toggle('no-anim', !animate);
    track.style.transform = `translateY(${-index * 100}%)`;

    screens.forEach((screen, i) => {
        screen.inert = i !== index; // off-screen sections can't be tabbed into
        if (i === index) screen.scrollTop = 0;
    });

    document.body.dataset.view = view;

    barLinks.forEach((link) => {
        if (link.dataset.go === view) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
    });

    if (push) {
        const url = view === 'home' ? location.pathname + location.search : `#${view}`;
        history.pushState({ view }, '', url);
    }

    // Move focus to the section heading after the slide, for keyboard and screen reader users
    if (current !== null) {
        const heading = screens[index].querySelector('h2');
        setTimeout(() => heading?.focus({ preventScroll: true }), animate ? SLIDE_MS : 0);
    }

    current = view;
    resetPageScroll();
}

document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-go]');
    if (!link) return;
    e.preventDefault();
    go(link.dataset.go);
});

window.addEventListener('popstate', () => {
    go(location.hash.slice(1) || 'home', { push: false });
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && current !== 'home') go('home');
});

// Initial view from the URL, without animating
go(location.hash.slice(1) || 'home', { push: false, animate: false });
window.addEventListener('load', resetPageScroll);
