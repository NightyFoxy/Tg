# FlowMate MVP — статическая сборка
Эта версия не требует Vite/React и собирается как обычные файлы.

## Как задеплоить на Vercel (лениво)
1. Создай новый проект на Vercel (Framework: **Other**).
2. Build Command — **пусто**, Output Directory — **.**
3. Залей *эти два файла* в корень репозитория (или импортируй папку).
4. Нажми **Deploy**.

## GitHub Pages
В Settings → Pages: Deploy from a branch → `main` + `/ (root)`.

Главное: `index.html` ссылается на `./app.js` и CDN Tailwind.
