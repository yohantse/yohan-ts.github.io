const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => { const open = nav.classList.toggle('open'); menuButton.setAttribute('aria-expanded', String(open)); });
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('open'); menuButton?.setAttribute('aria-expanded', 'false'); }));
const year = document.querySelector('#year'); if (year) year.textContent = new Date().getFullYear();
const formEl = document.querySelector('#contactForm');
if (formEl) {
 const requested = new URLSearchParams(location.search).get('interest');
 if (requested) { const select = formEl.querySelector('[name="interest"]'); const match = [...select.options].find(o => o.text.toLowerCase().includes(requested.replaceAll('-', ' ')) || o.value.toLowerCase() === requested); if (match) select.value = match.value; }
 formEl.addEventListener('submit', event => { event.preventDefault(); const data = new FormData(event.currentTarget); const subject = encodeURIComponent(`Website enquiry: ${data.get('interest')}`); const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nInterest: ${data.get('interest')}\n\nMessage:\n${data.get('message')}`); const feedback = document.querySelector('.form-feedback'); if (feedback) feedback.textContent = 'Opening your email app to prepare this enquiry…'; window.location.href = `mailto:ggammerler@gammerlertech.com?subject=${subject}&body=${body}`; });
}
