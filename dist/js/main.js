document.addEventListener('DOMContentLoaded', () => {
    const faqItems = document.querySelectorAll('.faq__item');

    faqItems.forEach((item) => {
        const trigger = item.querySelector('.faq__q');

        if (!trigger) {
            return;
        }

        trigger.addEventListener('click', () => {
            const isOpen = item.classList.contains('faq__item--open');

            item.classList.toggle('faq__item--open', !isOpen);
            trigger.setAttribute('aria-expanded', String(!isOpen));
        });
    });

    const setStickyCtaState = (element, isVisible, visibleClass) => {
        element.classList.toggle(visibleClass, isVisible);
    };

    const lastCta = document.querySelector('.faq + .cta');
    const stickyCta = document.querySelector('.sticky-cta');
    const problems = document.querySelector('.issues__problems');
    const prob1 = document.querySelector('.issues__prob1');

    const hasReachedTrigger = (entry) => {
        return entry.isIntersecting || entry.boundingClientRect.top <= 0;
    };

    const hasReachedElement = (element) => {
        return element.getBoundingClientRect().top < window.innerHeight;
    };

    const isElementVisible = (element) => {
        const rect = element.getBoundingClientRect();

        return rect.top < window.innerHeight && rect.bottom > 0;
    };

    const isSp = () => window.matchMedia('(max-width: 767px)').matches;

    if (!stickyCta || !lastCta) {
        return;
    }

    // SP（旧 bottomnav）: prob1 通過後 〜 最下部CTA手前まで表示
    let prob1HasEntered = false;
    let bottomnavLastCtaVisible = false;

    // PC（旧 side）: problems 通過後 〜 最下部CTA手前まで表示
    let problemsHasEntered = false;
    let sideLastCtaVisible = false;

    const updateStickyCta = () => {
        const isVisible = isSp()
            ? prob1HasEntered && !bottomnavLastCtaVisible
            : problemsHasEntered && !sideLastCtaVisible;

        setStickyCtaState(stickyCta, isVisible, 'sticky-cta--visible');
    };

    const syncBottomnavState = () => {
        if (!prob1) {
            return;
        }

        prob1HasEntered = hasReachedElement(prob1);
        bottomnavLastCtaVisible = isElementVisible(lastCta);
        updateStickyCta();
    };

    const syncSideState = () => {
        if (!problems) {
            return;
        }

        problemsHasEntered = hasReachedElement(problems);
        sideLastCtaVisible = isElementVisible(lastCta);
        updateStickyCta();
    };

    const syncStickyCtaState = () => {
        syncBottomnavState();
        syncSideState();
    };

    if (prob1) {
        const prob1Observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                prob1HasEntered = hasReachedTrigger(entry);
            });

            updateStickyCta();
        });

        prob1Observer.observe(prob1);
    }

    if (problems) {
        const problemsObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                problemsHasEntered = hasReachedTrigger(entry);
            });

            updateStickyCta();
        });

        problemsObserver.observe(problems);
    }

    const lastCtaObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            bottomnavLastCtaVisible = entry.isIntersecting;
            sideLastCtaVisible = entry.isIntersecting;
        });

        updateStickyCta();
    });

    lastCtaObserver.observe(lastCta);
    syncStickyCtaState();
    window.addEventListener('pageshow', syncStickyCtaState);
    window.addEventListener('resize', syncStickyCtaState);
});
