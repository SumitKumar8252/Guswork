(function () {
  'use strict';

  function initStickyHeader() {
    const stickyHeader = document.getElementById('stickyHeader');
    if (!stickyHeader) return;

    let lastScrollY = window.scrollY;
    let ticking = false;

    function updateStickyHeader() {
      const scrollY = window.scrollY;
      const scrollingUp = scrollY < lastScrollY;

      if (scrollY > 80 && !scrollingUp) {
        stickyHeader.classList.add('is-visible');
        stickyHeader.classList.remove('is-hidden');
      } else if (scrollY > 80 && scrollingUp) {
        stickyHeader.classList.add('is-visible', 'is-hidden');
      } else {
        stickyHeader.classList.add('is-visible');
        stickyHeader.classList.remove('is-hidden');
      }

      lastScrollY = scrollY;
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (ticking) return;
      window.requestAnimationFrame(updateStickyHeader);
      ticking = true;
    }, { passive: true });

    stickyHeader.classList.add('is-visible');
  }

  function initMobileNav() {
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobileNav');
    if (!hamburger || !mobileNav) return;

    hamburger.addEventListener('click', function () {
      const isOpen = hamburger.classList.toggle('is-open');
      mobileNav.classList.toggle('is-open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
      mobileNav.setAttribute('aria-hidden', String(!isOpen));
    });

    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('is-open');
        mobileNav.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
        mobileNav.setAttribute('aria-hidden', 'true');
      });
    });
  }

  function initProductGallery() {
    const track = document.getElementById('carouselTrack');
    const wrapper = document.getElementById('carouselWrapper');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsEl = document.getElementById('carouselDots');

    if (!track || !wrapper || !prevBtn || !nextBtn || !dotsEl) return;

    const slides = Array.from(track.querySelectorAll('.carousel-item'));
    const thumbs = Array.from(dotsEl.querySelectorAll('.gallery-thumb'));
    let currentIndex = 0;
    let dragOffsetX = 0;
    let pointerStartX = 0;
    let pointerStartY = 0;
    let isDragging = false;
    let resizeTimer;

    wrapper.setAttribute('tabindex', '0');

    function getItemWidth() {
      return wrapper.getBoundingClientRect().width;
    }

    function maxIndex() {
      return Math.max(0, slides.length - 1);
    }

    function updateThumbs() {
      thumbs.forEach(function (thumb) {
        const thumbIndex = Number(thumb.dataset.index);
        const isActive = thumbIndex === currentIndex;
        thumb.classList.toggle('is-active', isActive);
        thumb.setAttribute('aria-selected', String(isActive));
      });
    }

    function updateButtons() {
      prevBtn.disabled = currentIndex <= 0;
      nextBtn.disabled = currentIndex >= maxIndex();
    }

    function updateSlides() {
      slides.forEach(function (slide, index) {
        slide.setAttribute('aria-current', String(index === currentIndex));
      });
    }

    function goTo(index, animate) {
      currentIndex = Math.max(0, Math.min(index, maxIndex()));
      track.style.transition = animate === false ? 'none' : 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)';
      track.style.transform = 'translateX(-' + (currentIndex * getItemWidth()) + 'px)';
      updateThumbs();
      updateButtons();
      updateSlides();
    }

    function restorePosition() {
      track.style.transition = 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)';
      track.style.transform = 'translateX(-' + (currentIndex * getItemWidth()) + 'px)';
    }

    prevBtn.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      goTo(currentIndex - 1, true);
    });

    nextBtn.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      goTo(currentIndex + 1, true);
    });

    thumbs.forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        goTo(Number(thumb.dataset.index), true);
      });
    });

    wrapper.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goTo(currentIndex - 1, true);
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goTo(currentIndex + 1, true);
      }
    });

    wrapper.addEventListener('pointerdown', function (event) {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      if (event.target.closest('.gallery-nav')) return;

      pointerStartX = event.clientX;
      pointerStartY = event.clientY;
      dragOffsetX = 0;
      isDragging = true;
      wrapper.setPointerCapture(event.pointerId);
      track.style.transition = 'none';
    });

    wrapper.addEventListener('pointermove', function (event) {
      if (!isDragging) return;

      dragOffsetX = event.clientX - pointerStartX;
      const deltaY = event.clientY - pointerStartY;

      if (Math.abs(deltaY) > Math.abs(dragOffsetX) * 1.5) {
        isDragging = false;
        restorePosition();
        return;
      }

      event.preventDefault();

      const resistance = currentIndex <= 0 || currentIndex >= maxIndex() ? 0.32 : 1;
      track.style.transform = 'translateX(-' + ((currentIndex * getItemWidth()) - (dragOffsetX * resistance)) + 'px)';
    }, { passive: false });

    wrapper.addEventListener('pointerup', function (event) {
      if (!isDragging) return;

      isDragging = false;
      wrapper.releasePointerCapture(event.pointerId);

      if (dragOffsetX < -40) {
        goTo(currentIndex + 1, true);
      } else if (dragOffsetX > 40) {
        goTo(currentIndex - 1, true);
      } else {
        restorePosition();
      }
    });

    wrapper.addEventListener('pointercancel', function () {
      if (!isDragging) return;
      isDragging = false;
      restorePosition();
    });

    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        goTo(currentIndex, false);
      }, 120);
    });

    goTo(0, false);
  }

  function initApplicationsCarousel() {
    const track = document.getElementById('appTrack');
    const prevBtn = document.getElementById('appPrevBtn');
    const nextBtn = document.getElementById('appNextBtn');

    if (!track || !prevBtn || !nextBtn) return;

    let currentIndex = 0;
    let resizeTimer;

    function getItemWidth() {
      const firstCard = track.querySelector('.app-card');
      if (!firstCard) return 0;
      const gap = parseFloat(window.getComputedStyle(track).gap) || 20;
      return firstCard.getBoundingClientRect().width + gap;
    }

    function getMaxIndex() {
      const cards = track.querySelectorAll('.app-card').length;
      const viewportWidth = track.parentElement.getBoundingClientRect().width;
      const visibleCards = Math.max(1, Math.floor(viewportWidth / getItemWidth()));
      return Math.max(0, cards - visibleCards);
    }

    function goTo(index) {
      currentIndex = Math.max(0, Math.min(index, getMaxIndex()));
      track.style.transform = 'translateX(-' + (currentIndex * getItemWidth()) + 'px)';
      prevBtn.disabled = currentIndex <= 0;
      nextBtn.disabled = currentIndex >= getMaxIndex();
    }

    prevBtn.addEventListener('click', function () {
      goTo(currentIndex - 1);
    });

    nextBtn.addEventListener('click', function () {
      goTo(currentIndex + 1);
    });

    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        goTo(currentIndex);
      }, 120);
    });

    goTo(0);
  }

  function initProcessTabs() {
    const tabs = Array.from(document.querySelectorAll('.process-tab'));
    const panels = Array.from(document.querySelectorAll('.process-panel'));
    if (!tabs.length || !panels.length) return;

    // Keep one panel visible and sync button state with it.
    function setActive(targetName) {
      const activePanelId = 'process-' + targetName;

      tabs.forEach(function (tab) {
        const isActive = tab.dataset.processTarget === targetName;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
        tab.setAttribute('tabindex', isActive ? '0' : '-1');
      });

      panels.forEach(function (panel) {
        const isActive = panel.id === activePanelId;
        panel.classList.toggle('is-active', isActive);
        panel.hidden = !isActive;
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        setActive(tab.dataset.processTarget);
      });

      tab.addEventListener('keydown', function (event) {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;

        event.preventDefault();
        const direction = event.key === 'ArrowRight' ? 1 : -1;
        const nextIndex = (index + direction + tabs.length) % tabs.length;
        tabs[nextIndex].focus();
        setActive(tabs[nextIndex].dataset.processTarget);
      });
    });

    setActive(tabs[0].dataset.processTarget);
  }

  function initTestimonialsMotion() {
    const viewport = document.querySelector('.testimonials__viewport');
    const track = viewport ? viewport.querySelector('.testimonials__track') : null;
    if (!viewport || !track) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopMinWidth = 901;
    const speedPx = 0.38;

    let rafId = null;
    let paused = false;
    let loopWidth = 0;
    let offset = 170;
    let resizeTimer;
    const originalCount = track.children.length;

    function clonesExist() {
      return track.children.length > originalCount;
    }

    function addClones() {
      if (clonesExist()) return;
      Array.from(track.children).forEach(function (card) {
        const clone = card.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
      });
    }

    function removeClones() {
      while (track.children.length > originalCount) {
        track.removeChild(track.lastElementChild);
      }
    }

    function measure() {
      loopWidth = track.scrollWidth / (clonesExist() ? 2 : 1);
      if (offset >= loopWidth) offset = 0;
    }

    function frame() {
      if (!rafId) return;
      if (!paused) {
        offset += speedPx;
        if (offset >= loopWidth) offset -= loopWidth;
        track.style.transform = 'translate3d(-' + offset + 'px, 0, 0)';
      }
      rafId = window.requestAnimationFrame(frame);
    }

    function stop(reset) {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }

      if (reset) {
        removeClones();
        offset = 0;
        track.style.transform = 'translate3d(0, 0, 0)';
      }
    }

    function start() {
      const shouldRun = window.innerWidth >= desktopMinWidth && !reduceMotion.matches;
      if (!shouldRun) {
        stop(true);
        return;
      }

      addClones();
      measure();

      if (!rafId) {
        rafId = window.requestAnimationFrame(frame);
      }
    }

    viewport.addEventListener('mouseenter', function () {
      paused = true;
    });

    viewport.addEventListener('mouseleave', function () {
      paused = false;
    });

    viewport.addEventListener('focusin', function () {
      paused = true;
    });

    viewport.addEventListener('focusout', function () {
      paused = false;
    });

    document.addEventListener('visibilitychange', function () {
      paused = document.hidden;
    });

    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        start();
      }, 120);
    });

    if (typeof reduceMotion.addEventListener === 'function') {
      reduceMotion.addEventListener('change', start);
    }

    start();
  }

  function initRevealAnimations() {
    const revealItems = document.querySelectorAll(
      '.section-header, .feature-card, .app-card, .process-shell, .testimonial-card, .solution-card, .resource-list, .contact-panel, .site-footer__banner'
    );

    if (!revealItems.length) return;

    revealItems.forEach(function (item, index) {
      item.classList.add('reveal');
      item.style.transitionDelay = (index % 4) * 90 + 'ms';
    });

    if (!('IntersectionObserver' in window)) {
      revealItems.forEach(function (item) {
        item.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  }

  initStickyHeader();
  initMobileNav();
  initProductGallery();
  initApplicationsCarousel();
  initProcessTabs();
  initTestimonialsMotion();
  initRevealAnimations();
})();
