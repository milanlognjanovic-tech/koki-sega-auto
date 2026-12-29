// Mobile menu: open/close when the ☰ button is clicked
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', open);
});

// Close the menu after clicking a link (on mobile)
nav.querySelectorAll('a').forEach(link =>
  link.addEventListener('click', () => nav.classList.remove('is-open'))
);

// Footer year updates automatically
document.getElementById('year').textContent = new Date().getFullYear();
