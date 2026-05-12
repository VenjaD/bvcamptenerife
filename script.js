// i18n
let currentLang = localStorage.getItem('bvcamp-lang') || 'en';

function applyTranslations(lang) {
  const t = translations[lang] || translations.en;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = t[el.dataset.i18n];
    if (v !== undefined) el.textContent = v;
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const v = t[el.dataset.i18nHtml];
    if (v !== undefined) el.innerHTML = v;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const v = t[el.dataset.i18nPlaceholder];
    if (v !== undefined) el.placeholder = v.replace(' *', '');
  });
  document.querySelectorAll('option[data-i18n]').forEach(el => {
    const v = t[el.dataset.i18n];
    if (v !== undefined) el.textContent = v;
  });
  document.documentElement.lang = lang;
  document.body.classList.toggle('lang-th', lang === 'th');
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  localStorage.setItem('bvcamp-lang', lang);
  currentLang = lang;
}

function setLang(lang) { applyTranslations(lang); }

// Init AOS
AOS.init({ duration: 700, once: true, offset: 60, easing: 'ease-out-cubic' });

// Navbar scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// Mobile menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => navLinks.classList.remove('open')));

// Language switcher
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => setLang(btn.dataset.lang));
});

// Counter animation
let counted = false;
function runCounters() {
  if (counted) return;
  const bar = document.querySelector('.stats-bar');
  if (!bar) return;
  if (bar.getBoundingClientRect().top < window.innerHeight * 0.9) {
    counted = true;
    document.querySelectorAll('.stat-number[data-count]').forEach(el => {
      const target = parseInt(el.dataset.count);
      let current = 0;
      const step = target / (1800 / 16);
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { el.textContent = target; clearInterval(timer); }
        else { el.textContent = Math.floor(current); }
      }, 16);
    });
  }
}
window.addEventListener('scroll', runCounters);
runCounters();

// Testimonials
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial:not(.testimonial-controls)');
const dots = document.querySelectorAll('.dot');

function goToTestimonial(index) {
  testimonials[currentTestimonial].classList.remove('active');
  dots[currentTestimonial].classList.remove('active');
  currentTestimonial = ((index % testimonials.length) + testimonials.length) % testimonials.length;
  testimonials[currentTestimonial].classList.add('active');
  dots[currentTestimonial].classList.add('active');
}
function prevTestimonial() { goToTestimonial(currentTestimonial - 1); }
function nextTestimonial() { goToTestimonial(currentTestimonial + 1); }
setInterval(nextTestimonial, 5500);

// Gallery lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});
function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

// Booking form
const bookingForm = document.getElementById('bookingForm');
const formSuccess = document.getElementById('formSuccess');
if (bookingForm) {
  bookingForm.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = bookingForm.querySelector('button[type="submit"]');
    const orig = btn.innerHTML;
    btn.innerHTML = '<span>...</span>';
    btn.disabled = true;
    try {
      const res = await fetch(bookingForm.action, {
        method: 'POST', body: new FormData(bookingForm), headers: { 'Accept': 'application/json' }
      });
      if (res.ok) { bookingForm.style.display = 'none'; formSuccess.style.display = 'block'; }
      else { throw new Error(); }
    } catch {
      btn.innerHTML = orig;
      btn.disabled = false;
      alert('Something went wrong. Please email us at info@bvcamptenerife.com');
    }
  });
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
    }
  });
});

// Apply saved language on load
applyTranslations(currentLang);
