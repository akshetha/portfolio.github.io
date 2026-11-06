(function() {
  "use strict";

  /**
   * Header toggle
   */
  const headerToggleBtn = document.querySelector('.header-toggle');

  function headerToggle() {
    document.querySelector('#header').classList.toggle('header-show');
    headerToggleBtn.classList.toggle('bi-list');
    headerToggleBtn.classList.toggle('bi-x');
  }
  headerToggleBtn.addEventListener('click', headerToggle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.header-show')) {
        headerToggle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init typed.js
   */
  const selectTyped = document.querySelector('.typed');
  if (selectTyped) {
    let typed_strings = selectTyped.getAttribute('data-typed-items');
    typed_strings = typed_strings.split(',');
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
  }

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    // Activate the final section when its heading reaches mid-screen, since
    // short sections may never reach the normal 200px activation line.
    const lastSectionLink = Array.from(navmenulinks).reverse().find(link =>
      link.hash && document.getElementById(link.hash.slice(1))
    );
    const lastSection = lastSectionLink && document.getElementById(lastSectionLink.hash.slice(1));
    const atPageBottom = window.scrollY > 0 &&
      Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2;
    const finalSectionInView = lastSection && window.scrollY > 0 &&
      lastSection.getBoundingClientRect().top <= Math.max(200, window.innerHeight * 0.5);
    if (lastSectionLink && (atPageBottom || finalSectionInView)) {
      navmenulinks.forEach(link => link.classList.toggle('active', link === lastSectionLink));
      return;
    }

    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);
  window.addEventListener('resize', navmenuScrollspy);

  /**
   * Skills marquee: allow manual drag/touch scrolling, then resume
   * automatic scroll once the user stops interacting.
   */
  const marqueeTrack = document.querySelector('.logos .marquee .track');
  if (marqueeTrack) {
    const MARQUEE_DURATION = 40; // seconds, must match the CSS animation duration
    const MARQUEE_RESUME_DELAY = 350; // ms of inactivity before auto-scroll resumes

    let isDragging = false;
    let pointerId = null;
    let startPointerX = 0;
    let startOffset = 0;
    let offset = 0;
    let resumeTimer = null;

    function getTranslateX(el) {
      const transform = window.getComputedStyle(el).transform;
      if (transform === 'none') return 0;
      const match = transform.match(/matrix.*\((.+)\)/);
      if (!match) return 0;
      const values = match[1].split(', ');
      return parseFloat(values[4]) || 0;
    }

    function pauseMarqueeAutoScroll() {
      const currentX = getTranslateX(marqueeTrack);
      offset = -currentX;
      marqueeTrack.style.animation = 'none';
      marqueeTrack.style.transform = `translateX(${currentX}px)`;
    }

    function resumeMarqueeAutoScroll() {
      const half = marqueeTrack.scrollWidth / 2;
      if (half <= 0) return;
      const frac = ((offset % half) + half) % half / half;
      marqueeTrack.style.transform = '';
      marqueeTrack.style.animation = `marquee ${MARQUEE_DURATION}s linear infinite`;
      marqueeTrack.style.animationDelay = `-${frac * MARQUEE_DURATION}s`;
    }

    marqueeTrack.addEventListener('pointerdown', (e) => {
      clearTimeout(resumeTimer);
      isDragging = true;
      pointerId = e.pointerId;
      marqueeTrack.classList.add('dragging');
      marqueeTrack.setPointerCapture(pointerId);
      pauseMarqueeAutoScroll();
      startPointerX = e.clientX;
      startOffset = offset;
    });

    marqueeTrack.addEventListener('pointermove', (e) => {
      if (!isDragging || e.pointerId !== pointerId) return;
      const dx = e.clientX - startPointerX;
      const half = marqueeTrack.scrollWidth / 2;
      if (half <= 0) return;
      let newOffset = startOffset - dx;
      newOffset = ((newOffset % half) + half) % half;
      offset = newOffset;
      marqueeTrack.style.transform = `translateX(-${offset}px)`;
    });

    function endMarqueeDrag(e) {
      if (!isDragging || (e && e.pointerId !== pointerId)) return;
      isDragging = false;
      marqueeTrack.classList.remove('dragging');
      try { marqueeTrack.releasePointerCapture(pointerId); } catch (err) {}
      pointerId = null;
      resumeTimer = setTimeout(resumeMarqueeAutoScroll, MARQUEE_RESUME_DELAY);
    }

    marqueeTrack.addEventListener('pointerup', endMarqueeDrag);
    marqueeTrack.addEventListener('pointercancel', endMarqueeDrag);
    marqueeTrack.addEventListener('pointerleave', endMarqueeDrag);
  }

  /**
   * The Block Breaker
   */
  const gameCta = document.getElementById('game-cta');
  if (gameCta) {
    function toggleGameCta() {
      const scrolledToBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 10);
      gameCta.classList.toggle('active', scrolledToBottom);
    }
    window.addEventListener('load', toggleGameCta);
    document.addEventListener('scroll', toggleGameCta);
    window.addEventListener('resize', toggleGameCta);
  }

})();