document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggle
  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');

  function closeNav() {
    mainNav.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');
  }

  navToggle.addEventListener('click', function () {
    var isOpen = mainNav.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('nav-open', isOpen);
  });

  document.body.addEventListener('click', function (e) {
    if (document.body.classList.contains('nav-open') && !mainNav.contains(e.target) && e.target !== navToggle) {
      closeNav();
    }
  });

  // Close nav + smooth scroll on link click, and highlight active link
  var navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      closeNav();
      navLinks.forEach(function (l) { l.classList.remove('active'); });
      link.classList.add('active');
    });
  });

  // Active link on scroll
  var sections = Array.from(document.querySelectorAll('main > section[id], header + main section[id]'))
    .concat(Array.from(document.querySelectorAll('section[id]')));
  var sectionMap = {};
  document.querySelectorAll('section[id], .hero[id]').forEach(function (s) { sectionMap[s.id] = s; });

  var linkById = {};
  navLinks.forEach(function (l) { linkById[l.getAttribute('href').replace('#', '')] = l; });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var id = entry.target.id;
        if (linkById[id]) {
          navLinks.forEach(function (l) { l.classList.remove('active'); });
          linkById[id].classList.add('active');
        }
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  Object.keys(sectionMap).forEach(function (id) { observer.observe(sectionMap[id]); });

  // Sticky header shadow on scroll
  var header = document.getElementById('siteHeader');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 10) {
      header.style.boxShadow = '0 8px 24px rgba(28,19,12,.12)';
    } else {
      header.style.boxShadow = 'none';
    }
  });

  // Lightbox gallery
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightboxImg');
  var lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.gallery-item').forEach(function (item) {
    item.addEventListener('click', function () {
      lightboxImg.src = item.getAttribute('data-full');
      lightboxImg.alt = item.querySelector('img').alt;
      lightbox.classList.add('open');
    });
  });

  function closeLightbox() { lightbox.classList.remove('open'); lightboxImg.src = ''; }
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLightbox(); });

  // Footer year
  document.getElementById('year').textContent = new Date().getFullYear();
});
