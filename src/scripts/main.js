import '../styles/main.scss';

const menu = document.querySelector('[data-menu]');
const openBtn = document.querySelector('[data-menu-open]');
const closeBtn = document.querySelector('[data-menu-close]');
const menuLinks = document.querySelectorAll('[data-menu-link]');

function setMenuOpen(isOpen) {
  if (!menu) return;

  menu.classList.toggle('menu--open', isOpen);
  menu.setAttribute('aria-hidden', String(!isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

openBtn?.addEventListener('click', () => setMenuOpen(true));
closeBtn?.addEventListener('click', () => setMenuOpen(false));

menuLinks.forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu?.classList.contains('menu--open')) {
    setMenuOpen(false);
  }
});

// Підставляємо URL картинок із src/assets/ так, щоб Vite коректно зібрав їх під /landing-bang-olufsen/
const assetUrls = import.meta.glob('../assets/*', {
  eager: true,
  import: 'default',
});

const imageMap = {
  'Beosound A5': 'beosound-a5',
  'Beoplay HX': 'beoplay-hx',
  'Beosound Theatre': 'beosound-theatre',
  'Portable speaker 1': 'portable-1',
  'Portable speaker 2': 'portable-2',
  'Earphones 1': 'earphones-1',
  'Earphones 2': 'earphones-2',
  'Smart Home 1': 'smart-home-1',
  'Smart Home 2': 'smart-home-2',
  'Bang & Olufsen Beosystem turntable and speaker': 'about-banner',
};

document.querySelectorAll('img').forEach((img) => {
  const key = imageMap[img.alt];
  if (!key) return;

  const matchedEntry = Object.entries(assetUrls).find(([filePath]) => {
    const fileName = filePath
      .split('/')
      .pop()
      ?.replace(/\.[^.]+$/, '');
    return fileName === key;
  });

  if (matchedEntry) {
    img.src = matchedEntry[1];
  }
});
