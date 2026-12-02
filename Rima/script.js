const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));
document.querySelector('#year').textContent = new Date().getFullYear();

document.querySelector('#contactForm')?.addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Website enquiry: ${form.get('interest')}`);
  const body = encodeURIComponent(
    `Name: ${form.get('name')}\nEmail: ${form.get('email')}\nInterest: ${form.get('interest')}\n\nMessage:\n${form.get('message')}`
  );
  document.querySelector('.form-feedback').textContent = 'Opening your email app to send this enquiry…';
  window.location.href = `mailto:sales@rima-system-na.com?subject=${subject}&body=${body}`;
});
