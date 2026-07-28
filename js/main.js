const initHeroSwiper = () => {
    const hero = document.querySelector('.hero-swiper');

    if (!hero || typeof Swiper === 'undefined') return;

    new Swiper(hero, {
        loop: true,
        speed: 800,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '#hero .swiper-pagination',
            clickable: true,
        },
        a11y: {
            enabled: true,
        },
    });
};

const initHeroControl = () => {
    const control = document.querySelector('#hero .control');
    const hero = document.querySelector('.hero-swiper');

    if (!control || !hero) return;

    control.addEventListener('click', () => {
        const swiper = hero.swiper;
        const isPaused = control.classList.toggle('is-paused');

        if (swiper) {
            if (isPaused) {
                swiper.autoplay.stop();
            } else {
                swiper.autoplay.start();
            }
        }

        control.setAttribute('aria-label', isPaused ? '슬라이드 재생' : '슬라이드 일시정지');
    });
};

const initHorizontalSlider = ({
    listSelector,
    prevSelector,
    nextSelector,
    itemSelector,
}) => {
    const list = document.querySelector(listSelector);
    const prevButton = document.querySelector(prevSelector);
    const nextButton = document.querySelector(nextSelector);

    if (!list || !prevButton || !nextButton) return;

    const getMoveDistance = () => {
        const item = list.querySelector(itemSelector);

        if (!item) return list.clientWidth;

        const styles = window.getComputedStyle(list);
        const gap = Number.parseFloat(styles.columnGap) || 0;

        return item.getBoundingClientRect().width + gap;
    };

    prevButton.addEventListener('click', () => {
        list.scrollBy({
            left: -getMoveDistance(),
            behavior: 'smooth',
        });
    });

    nextButton.addEventListener('click', () => {
        list.scrollBy({
            left: getMoveDistance(),
            behavior: 'smooth',
        });
    });
};

const updateSliderActiveArea = (swiper, innerSelector, options = {}) => {
    const inner = document.querySelector(innerSelector);

    if (!inner) return;

    const { disableRight = false } = options;
    const innerRect = inner.getBoundingClientRect();

    swiper.slides.forEach((slide) => {
        const slideRect = slide.getBoundingClientRect();
        const isOutsideLeft = slideRect.right <= innerRect.left + 1;
        const isOutsideRight = disableRight && slideRect.left >= innerRect.right - 1;
        const isOutside = isOutsideLeft || isOutsideRight;

        slide.classList.toggle('is-outside-left', isOutside);
        slide.setAttribute('aria-hidden', String(isOutside));

        slide.querySelectorAll('a, button').forEach((element) => {
            if (isOutside) {
                element.setAttribute('tabindex', '-1');
            } else {
                element.removeAttribute('tabindex');
            }
        });
    });
};

const updatePromotionSlideState = (swiper) => {
    updateSliderActiveArea(swiper, '.con1 .inner');
};

const updateLiveSlideState = (swiper) => {
    updateSliderActiveArea(swiper, '.con2 .inner', { disableRight: true });
};

const initPromotionSlider = () => {
    const slider = document.querySelector('.promotion-swiper');

    if (!slider || typeof Swiper === 'undefined') return;

    new Swiper(slider, {
        loop: true,
        speed: 600,
        slidesPerView: 'auto',
        slidesPerGroup: 1,
        spaceBetween: 23,
        navigation: {
            prevEl: '.con1 .slide-button.prev',
            nextEl: '.con1 .slide-button.next',
        },
        on: {
            init: updatePromotionSlideState,
            progress: updatePromotionSlideState,
            loopFix: updatePromotionSlideState,
            resize: updatePromotionSlideState,
            slideChangeTransitionEnd: updatePromotionSlideState,
            touchEnd: updatePromotionSlideState,
        },
        a11y: {
            enabled: true,
        },
    });
};

const initLiveSlider = () => {
    const slider = document.querySelector('.live-swiper');

    if (!slider || typeof Swiper === 'undefined') return;

    new Swiper(slider, {
        loop: true,
        speed: 600,
        slidesPerView: 'auto',
        slidesPerGroup: 1,
        spaceBetween: 23,
        navigation: {
            prevEl: '.con2 .live-slide.prev',
            nextEl: '.con2 .live-slide.next',
        },
        on: {
            init: updateLiveSlideState,
            progress: updateLiveSlideState,
            loopFix: updateLiveSlideState,
            resize: updateLiveSlideState,
            slideChangeTransitionEnd: updateLiveSlideState,
            touchEnd: updateLiveSlideState,
        },
        a11y: {
            enabled: true,
        },
    });
};

const initRankingSlider = () => {
    const slider = document.querySelector('.ranking-swiper');
    const wrapper = slider?.querySelector('.ranking-list');

    if (!slider || !wrapper || typeof Swiper === 'undefined') return;

    const originalCards = Array.from(wrapper.querySelectorAll('.ranking-card')).slice(0, 8);
    const groupCount = 3;
    const cardsPerGroup = 8;

    wrapper.textContent = '';

    for (let groupIndex = 0; groupIndex < groupCount; groupIndex += 1) {
        const groupSlide = document.createElement('li');
        const groupList = document.createElement('ul');

        groupSlide.className = 'swiper-slide ranking-group';
        groupList.className = 'ranking-group-list';

        originalCards.slice(0, cardsPerGroup).forEach((card) => {
            const clonedSlide = card.cloneNode(true);

            clonedSlide.classList.remove('swiper-slide');

            groupList.appendChild(clonedSlide);
        });

        groupSlide.appendChild(groupList);
        wrapper.appendChild(groupSlide);
    }

    new Swiper(slider, {
        loop: true,
        speed: 600,
        slidesPerView: 1,
        slidesPerGroup: 1,
        spaceBetween: 20,
        navigation: {
            prevEl: '.con3 .ranking-slide.prev',
            nextEl: '.con3 .ranking-slide.next',
        },
        a11y: {
            enabled: true,
        },
    });
};

const initTopButton = () => {
    const topButton = document.querySelector('#footer .top-button');
    const hero = document.querySelector('#hero');
    const footer = document.querySelector('#footer');

    if (!topButton || !hero || !footer) return;

    let isTicking = false;

    const updateTopButton = () => {
        const heroRect = hero.getBoundingClientRect();
        const footerRect = footer.getBoundingClientRect();
        const isHeroVisible = heroRect.top < window.innerHeight && heroRect.bottom > 0;
        const isFooterVisible = footerRect.top < window.innerHeight && footerRect.bottom > 0;

        topButton.classList.toggle('is-hidden', isHeroVisible);
        topButton.classList.toggle('is-footer', !isHeroVisible && isFooterVisible);
        isTicking = false;
    };

    const requestTopButtonUpdate = () => {
        if (isTicking) return;

        isTicking = true;
        window.requestAnimationFrame(updateTopButton);
    };

    topButton.addEventListener('click', (event) => {
        event.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    });

    window.addEventListener('scroll', requestTopButtonUpdate, { passive: true });
    window.addEventListener('resize', requestTopButtonUpdate);
    updateTopButton();
};

(() => {
    initHeroSwiper();
    initHeroControl();
    initPromotionSlider();
    initLiveSlider();
    initRankingSlider();
    initTopButton();
})();
