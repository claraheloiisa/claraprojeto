/*
  Interações principais do projeto.
  Tudo foi feito com JavaScript puro para praticar os fundamentos estudados.
*/

const body = document.body;
const header = document.querySelector('.header');
const menuButton = document.querySelector('#menuButton');
const navList = document.querySelector('#navList');
const themeButton = document.querySelector('#themeButton');
const themeIcon = document.querySelector('#themeIcon');
const navLinks = document.querySelectorAll('.nav-list a');
const revealElements = document.querySelectorAll('.reveal');

// Mantém o tema escolhido salvo no navegador do usuário.
const savedTheme = localStorage.getItem('discoverfolio-theme');

if (savedTheme === 'light') {
  body.classList.add('light-theme');
  themeIcon.textContent = '☀️';
}

function toggleTheme() {
  body.classList.toggle('light-theme');

  const isLightTheme = body.classList.contains('light-theme');
  themeIcon.textContent = isLightTheme ? '☀️' : '🌙';
  localStorage.setItem('discoverfolio-theme', isLightTheme ? 'light' : 'dark');
}

function toggleMenu() {
  navList.classList.toggle('active');

  const menuIsOpen = navList.classList.contains('active');
  menuButton.setAttribute('aria-expanded', menuIsOpen);
}

function closeMenu() {
  navList.classList.remove('active');
  menuButton.setAttribute('aria-expanded', 'false');
}

function changeHeaderOnScroll() {
  if (window.scrollY > 20) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

// Mostra os elementos aos poucos quando aparecem na tela.
function revealOnScroll() {
  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (elementTop < windowHeight - 80) {
      element.classList.add('visible');
    }
  });
}

// Pequeno detalhe criativo: muda o texto do status ao passar o mouse.
const statusText = document.querySelector('.status-card p');
const heroCard = document.querySelector('.hero-card');
const originalStatusText = statusText.textContent;

heroCard.addEventListener('mouseenter', () => {
  statusText.textContent = 'Aprendendo um commit por vez';
});

heroCard.addEventListener('mouseleave', () => {
  statusText.textContent = originalStatusText;
});

themeButton.addEventListener('click', toggleTheme);
menuButton.addEventListener('click', toggleMenu);

navLinks.forEach((link) => {
  link.addEventListener('click', closeMenu);
});

window.addEventListener('scroll', () => {
  changeHeaderOnScroll();
  revealOnScroll();
});

window.addEventListener('load', () => {
  changeHeaderOnScroll();
  revealOnScroll();
});
