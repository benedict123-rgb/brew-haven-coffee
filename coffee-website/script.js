// Paste each product's Stripe Payment Link below (Dashboard → Payment Links).
// Leave a value blank until that product's checkout link is ready.
const stripePaymentLinks = {
  espresso: '',
  'honey-latte': '',
  'cold-brew': '',
  cappuccino: '',
  'flat-white': '',
  'pour-over': ''
};
document.querySelectorAll('.order-link').forEach(link => {
  const paymentUrl = stripePaymentLinks[link.dataset.product];
  if (paymentUrl) {
    link.href = paymentUrl;
    link.target = '_blank';
    link.rel = 'noopener';
    link.hidden = false;
  }
});
const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-menu');
const navLinks = [...document.querySelectorAll('.nav-link')];

function closeMenu() {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open menu');
}
toggle.addEventListener('click', () => {
  const isOpen = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!isOpen));
  toggle.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
  nav.classList.toggle('open', !isOpen);
});
navLinks.forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 30));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  revealObserver.observe(element);
});

const reviews = [
  { quote: '“The honey oat latte is a hug in a mug. The people are lovely, the space is cozy, and somehow they remember my order every time.”', name: 'Jamie R.', detail: 'Local regular · 5 months ago', avatar: 'J' },
  { quote: '“A little neighborhood gem. The pour over is always delicious and the team is so kind. I bring everyone who visits me here.”', name: 'Taylor M.', detail: 'Coffee fan · 2 months ago', avatar: 'T' },
  { quote: '“Best slow mornings in town. Great coffee, warm light, and the kind of place where you accidentally stay for another cup.”', name: 'Morgan L.', detail: 'Neighbor · 3 weeks ago', avatar: 'M' }
];
let reviewIndex = 0;
function showReview(index) {
  reviewIndex = (index + reviews.length) % reviews.length;
  const review = reviews[reviewIndex];
  document.querySelector('#review-quote').textContent = review.quote;
  document.querySelector('#review-name').textContent = review.name;
  document.querySelector('#review-detail').textContent = review.detail;
  document.querySelector('#review-avatar').textContent = review.avatar;
  document.querySelectorAll('.dot').forEach((dot, i) => dot.classList.toggle('selected', i === reviewIndex));
}
document.querySelector('.prev').addEventListener('click', () => showReview(reviewIndex - 1));
document.querySelector('.next').addEventListener('click', () => showReview(reviewIndex + 1));
document.querySelectorAll('.dot').forEach((dot, i) => dot.addEventListener('click', () => showReview(i)));

document.querySelector('#contact-form').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#form-message').textContent = 'Thanks for your note! This demo form is ready to connect to an email service.';
  event.currentTarget.reset();
});
document.querySelector('#year').textContent = new Date().getFullYear();

