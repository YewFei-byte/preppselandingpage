/* PrePPSE landing page */
(function () {
  // The same navigation remains available without JavaScript.
  var menuButton = document.querySelector('.menu-toggle');
  var mainNav = document.getElementById('mainNav');
  if (menuButton && mainNav) {
    document.querySelector('.site-header').classList.add('nav-ready');
    function closeMenu() {
      menuButton.setAttribute('aria-expanded', 'false');
      mainNav.classList.remove('is-open');
    }
    menuButton.addEventListener('click', function () {
      var open = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(open));
      mainNav.classList.toggle('is-open', open);
    });
    mainNav.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        closeMenu();
        menuButton.focus();
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) closeMenu();
    });
  }
  // ---- Year ----
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // Language versions are static pages linked in the header. Preserve the
  // current section when switching; the ordinary links also work without JS.
  document.querySelectorAll('.lang-opt').forEach(function (link) {
    link.addEventListener('click', function () {
      link.hash = window.location.hash;
    });
  });

  // Answers remain readable if JavaScript is unavailable.
  var faq = document.querySelector('.faq-accordion');
  if (faq) {
    var faqMore = faq.querySelector('.faq-more');
    var faqMoreLabel = faqMore.querySelector('span');
    var faqMoreText = faqMoreLabel.textContent;
    var faqExtra = document.getElementById(faqMore.getAttribute('aria-controls'));
    var openQuestion = null;

    function setAnswer(question, expanded) {
      var panel = document.getElementById(question.getAttribute('aria-controls'));
      question.setAttribute('aria-expanded', String(expanded));
      panel.setAttribute('aria-hidden', String(!expanded));
      panel.inert = !expanded;
    }

    function setExtraQuestions(expanded) {
      if (!expanded && openQuestion && faqExtra.contains(openQuestion)) {
        setAnswer(openQuestion, false);
        openQuestion = null;
      }
      faqExtra.hidden = !expanded;
      faqMore.setAttribute('aria-expanded', String(expanded));
      faqMoreLabel.textContent = expanded ? faqMore.dataset.lessLabel : faqMoreText;
    }

    faq.querySelectorAll('.faq-summary').forEach(function (question) {
      setAnswer(question, false);
      question.disabled = false;
      question.addEventListener('click', function () {
        faq.classList.add('faq-interactive');
        var expanded = openQuestion !== question;
        if (openQuestion) setAnswer(openQuestion, false);
        if (expanded) setAnswer(question, true);
        openQuestion = expanded ? question : null;
      });
    });

    faqMore.addEventListener('click', function () {
      var expanded = faqExtra.hidden;
      setExtraQuestions(expanded);
      // The toggle stays at the end of the list. Start at the newly revealed questions.
      var nextFocus = expanded ? faqExtra.querySelector('.faq-summary') : faqMore;
      nextFocus.focus({ preventScroll: true });
      nextFocus.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    });
    setExtraQuestions(false);
    faqMore.hidden = false;

    function revealLinkedQuestion() {
      var target = document.getElementById(window.location.hash.slice(1));
      if (target && faqExtra.hidden && faqExtra.contains(target)) {
        setExtraQuestions(true);
        target.scrollIntoView({ behavior: 'instant' });
      }
    }
    revealLinkedQuestion();
    window.addEventListener('hashchange', revealLinkedQuestion);
  }

  // ---- Screenshot viewer ----
  var viewer = document.getElementById('featureViewer');
  if (viewer && typeof viewer.showModal === 'function') {
    var viewerImageContainer = viewer.querySelector('.feature-viewer-image');
    var viewerTitle = document.getElementById('featureViewerTitle');
    document.querySelectorAll('.feat-link, .shop-floor-enlarge').forEach(function (link) {
      link.addEventListener('click', function (event) {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        var labelIds = (link.getAttribute('aria-labelledby') || '').split(/\s+/);
        var title = labelIds.map(function (id) { return document.getElementById(id); })
          .filter(function (node) { return node && node.id !== 'shop-floor-enlarge-label'; })
          .map(function (node) { return node.textContent.trim(); }).join(' ');
        viewerTitle.textContent = title || link.textContent.trim();
        var thumbnail = link.querySelector('img') || link.parentElement.querySelector('.shop-floor-image');
        var viewerImage = document.createElement('img');
        viewerImage.alt = thumbnail && thumbnail.alt ? thumbnail.alt : viewerTitle.textContent;
        viewerImage.src = link.href || link.getAttribute('data-image');
        viewerImageContainer.replaceChildren(viewerImage);
        viewer.showModal();
        document.documentElement.classList.add('feature-viewer-open');
      });
    });
    viewer.querySelector('.feature-close').addEventListener('click', function () {
      viewer.close();
    });
    viewer.addEventListener('click', function (event) {
      var bounds = viewer.getBoundingClientRect();
      if (event.target === viewer && (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom)) viewer.close();
    });
    viewer.addEventListener('close', function () {
      document.documentElement.classList.remove('feature-viewer-open');
      viewerImageContainer.replaceChildren();
    });
  }

  // ---- Header shadow on scroll ----
  var header = document.querySelector('.site-header');
  window.addEventListener('scroll', function () {
    if (header) header.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });

  // ---- Reveal on scroll ----
  if ('IntersectionObserver' in window &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          // Content stays visible before, during and after this enhancement.
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  }
})();
