<img width="341" height="1280" alt="image" src="https://github.com/user-attachments/assets/0adef2b8-a32d-49b8-8fe7-809dd601074a" />
<img width="142" height="1280" alt="image" src="https://github.com/user-attachments/assets/aa8de9b8-d2dd-4b49-b20e-0f4e630fedca" />
<img width="87" height="1280" alt="image" src="https://github.com/user-attachments/assets/530556d6-cc10-48ba-b5ea-ecad2c1c7769" />
# Bang & Olufsen — Landing Page

Лендінг **Bang & Olufsen**, реалізований на базі **Vite**, **Pug** та модульного **SCSS**.

- **Демо (GitHub Pages):** [https://bodnarihor-tech.github.io/landing-bang-olufsen/]
- **Репозиторій:** [https://github.com/bodnarihor-tech/landing-bang-olufsen]

---

## 🔧 Вимоги до середовища

Для роботи з проєктом потрібен **Node.js** (рекомендовано версії 20+) та **npm**.

```bash
node -v
npm -v

🚀 Команди проєкту
Bash
# Встановлення залежностей
npm install

# Запуск сервера розробки
npm run dev

# Рендер Pug у HTML та збірка продакшн-версії у dist/
npm run build

# Окремий рендер Pug у index.html
npm run build:pug

# Локальний перегляд зібраної версії з dist/
npx vite preview

# Перевірка стилів (Stylelint) та форматування (Prettier)
npm run lint

# Окремі перевірки лінтерів
npm run lint:styles
npm run lint:format

# Автоформатування коду через Prettier
npx prettier --write .

🧩 Архітектура проєкту
Plaintext
src/
 ├─ assets/              # вихідні зображення (.jpeg)
 ├─ includes/            # head, meta, fonts
 ├─ layouts/             # базовий layout сторінки (main.pug)
 ├─ mixins/              # Pug-міксини (mixins.pug)
 ├─ pages/               # сторінки (index.pug)
 ├─ scripts/             # клієнтські скрипти та імпорт медіа (main.js)
 ├─ styles/              # модульний SCSS
 │   ├─ base/            # _reset.scss, _typography.scss, index.scss
 │   ├─ components/      # _about.scss, _button.scss, _categories.scss, _contacts.scss, _form.scss, _header.scss, _hero.scss, _menu.scss, _recommended.scss, index.scss
 │   ├─ layout/          # _grid.scss, index.scss
 │   ├─ utils/           # _mixins.scss, _variables.scss, index.scss
 │   └─ main.scss        # точка входу стилів
 └─ vite.config.js       # конфігурація Vite

 Особливості Pug, JS та SCSS
Pug та збірка: двоетапний процес — спочатку pug.renderFile('src/pages/index.pug', { basedir: 'src' }) генерує index.html, а потім Vite збирає бандл у dist/ із базовим шляхом /landing-bang-olufsen/.

Доступність форм: для полів name та email у формі зворотного зв'язку задано атрибути autocomplete.

Модульний SCSS: структуровані стилі за секціями та компонентами з підключенням через @use / @forward та індексні файли index.scss.

🛠 Інструменти, якість коду та деплой
Збірка та деплой: Vite, PostCSS, GitHub Actions (автоматичний лінтинг, збірка та публікація на GitHub Pages).

Якість коду: Stylelint (src/**/*.scss) та Prettier (prettier --check .).

📊 Результати збірки (dist/)
Ресурс / файл	Розмір у dist/	Примітка
beosound-theatre-*.jpeg	7.80 kB	Збірка Vite
beoplay-hx-*.jpeg	8.18 kB	Збірка Vite
smart-home-2-*.jpeg	13.57 kB	Збірка Vite
earphones-2-*.jpeg	27.74 kB	Збірка Vite
earphones-1-*.jpeg	28.35 kB	Збірка Vite
smart-home-1-*.jpeg	32.19 kB	Збірка Vite
portable-2-*.jpeg	32.47 kB	Збірка Vite
portable-1-*.jpeg	48.08 kB	Збірка Vite
about-banner-*.jpeg	1,017.23 kB	Збірка Vite
beosound-a5-*.jpeg	2,051.56 kB	Збірка Vite
Основний CSS (index-*.css)	9.07 kB (1.92 kB gzip)	Компіляція SCSS + PostCSS
Основний JS (index-*.js)	2.79 kB (1.15 kB gzip)	Бандл Vite
Сторінка (index.html)	7.10 kB (2.05 kB gzip)	Рендер Pug + обробка Vite
```
<img width="1906" height="1062" alt="image" src="https://github.com/user-attachments/assets/be2e4cda-9bdc-4f9c-9fb2-5ef4c5bd5204" />
