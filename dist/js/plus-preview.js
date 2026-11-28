const menuToggle = document.querySelector('.header__menu-toggle');
const headerMenu = document.querySelector('#header-menu');

if (menuToggle && headerMenu) {
    const desktop = window.matchMedia('(min-width: 768px)');

    menuToggle.addEventListener('click', () => {
        headerMenu.showModal();
        menuToggle.setAttribute('aria-expanded', 'true');
    });

    const closingClass = 'header-menu--closing';

    const closeMenu = async (event) => {
        event.preventDefault();
        if (headerMenu.classList.contains(closingClass)) {
            return;
        }

        headerMenu.classList.add(closingClass);
        const slide = headerMenu.getAnimations().find((animation) => animation.transitionProperty === 'transform');
        if (slide) {
            await slide.finished.catch(() => {});
        }

        if (headerMenu.classList.contains(closingClass)) {
            headerMenu.close();
        }
    };

    headerMenu.addEventListener('submit', closeMenu);
    headerMenu.addEventListener('cancel', closeMenu);

    headerMenu.addEventListener('close', () => {
        headerMenu.classList.remove(closingClass);
        menuToggle.setAttribute('aria-expanded', 'false');
    });

    desktop.addEventListener('change', () => {
        if (desktop.matches && headerMenu.open) {
            headerMenu.close();
        }
    });
}

const contactBar = document.querySelector('#aristo-lp-cv');

if (contactBar) {
    const sidebar = contactBar.querySelector('.cv-sidebar');
    const bottomBar = contactBar.querySelector('.fixed-footer');
    const phonePanel = contactBar.querySelector('#cv-phone-panel');
    const phoneToggle = contactBar.querySelector('.fixed-footer__link--phone');
    const phoneClose = contactBar.querySelector('.cv-phone__close');
    const introEnd = document.querySelector('#plus-issues');
    const finalContact = document.querySelector('#plus-contact');
    const desktop = window.matchMedia('(min-width: 768px)');
    let frame = 0;

    const closePhone = (returnFocus = true) => {
        if (phonePanel.hidden) {
            return;
        }

        phonePanel.hidden = true;
        phoneToggle.setAttribute('aria-expanded', 'false');
        if (returnFocus) {
            phoneToggle.focus();
        }
    };

    const showBar = (bar, visible) => {
        bar.classList.toggle('is-hidden', !visible);
        bar.inert = !visible;
    };

    const syncContactBar = () => {
        frame = 0;
        const visible = introEnd.getBoundingClientRect().top <= window.innerHeight * 0.38
            && finalContact.getBoundingClientRect().top >= window.innerHeight;
        const mobileVisible = visible && !desktop.matches;

        if (!mobileVisible) {
            closePhone(false);
        }

        showBar(sidebar, visible && desktop.matches);
        showBar(bottomBar, mobileVisible);
        document.body.classList.toggle('is-aristo-lp-cv-footer-visible', mobileVisible);
        if (mobileVisible) {
            document.body.style.setProperty('--aristo-lp-cv-footer-height', `${bottomBar.offsetHeight}px`);
        }
    };

    const scheduleSync = () => {
        if (!frame) {
            frame = window.requestAnimationFrame(syncContactBar);
        }
    };

    phoneToggle.addEventListener('click', () => {
        if (!phonePanel.hidden) {
            closePhone();
            return;
        }
        phonePanel.hidden = false;
        phoneToggle.setAttribute('aria-expanded', 'true');
        phonePanel.querySelector('.cv-phone__primary').focus({ preventScroll: true });
    });
    phoneClose.addEventListener('click', () => closePhone());
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !phonePanel.hidden) {
            event.preventDefault();
            closePhone();
        }
    });
    document.addEventListener('click', (event) => {
        if (!phonePanel.hidden && !bottomBar.contains(event.target)) {
            closePhone(false);
        }
    });

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync);
    window.addEventListener('pageshow', scheduleSync);
    desktop.addEventListener('change', scheduleSync);
    syncContactBar();
}

const properties = document.querySelector('#plus-properties');
const propertyControls = document.querySelectorAll('.property-pagination button');

if (properties && propertyControls.length) {
    const cards = [...properties.children];

    const updateProperty = () => {
        const viewportLeft = properties.getBoundingClientRect().left;
        const active = cards.reduce((closest, card, index) => {
            const distance = Math.abs(card.getBoundingClientRect().left - viewportLeft);
            return distance < closest.distance ? { index, distance } : closest;
        }, { index: 0, distance: Infinity }).index;

        propertyControls.forEach((button, index) => {
            if (index === active) {
                button.setAttribute('aria-current', 'true');
            } else {
                button.removeAttribute('aria-current');
            }
        });
    };

    propertyControls.forEach((button, index) => {
        button.addEventListener('click', () => {
            const left = cards[index].getBoundingClientRect().left
                - properties.getBoundingClientRect().left + properties.scrollLeft;
            const motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            properties.scrollTo({ left, behavior: motion ? 'instant' : 'smooth' });
        });
    });

    properties.addEventListener('scroll', updateProperty, { passive: true });
    window.addEventListener('resize', updateProperty);
}

const comparisonLayout = document.querySelector('.comparison-layout');

if (comparisonLayout) {
    const scroller = comparisonLayout.querySelector('.comparison-layout__scroller');
    const progress = comparisonLayout.querySelector('.comparison-layout__progress');
    const comparisonTable = scroller.querySelector('table');

    const syncComparisonProgress = () => {
        const height = comparisonTable.getBoundingClientRect().height;
        comparisonTable.style.setProperty('--comparison-table-height', height + 'px');
        const limit = scroller.scrollWidth - scroller.clientWidth;
        const scrollable = limit > 1;
        comparisonLayout.classList.toggle('is-scrollable', scrollable);
        progress.hidden = !scrollable;

        if (scrollable) {
            progress.value = scroller.scrollLeft / limit * Number(progress.max);
            progress.style.setProperty('--comparison-thumb-width', (100 * scroller.clientWidth / scroller.scrollWidth) + '%');
        }
    };

    scroller.addEventListener('scroll', () => {
        if (scroller.scrollLeft > 1) comparisonLayout.classList.add('has-scrolled');
        syncComparisonProgress();
    }, { passive: true });

    progress.addEventListener('input', () => {
        scroller.scrollLeft = Number(progress.value) / Number(progress.max) *
            (scroller.scrollWidth - scroller.clientWidth);
    });

    const comparisonResize = new ResizeObserver(syncComparisonProgress);
    comparisonResize.observe(scroller);
    comparisonResize.observe(comparisonTable);
    syncComparisonProgress();
}

const secondFaq = document.querySelector('.faq-grid > details:nth-child(2)');

if (secondFaq && window.matchMedia('(min-width: 768px)').matches) {
    secondFaq.open = true;
}
