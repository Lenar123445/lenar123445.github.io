# Ленар Сайфуллин · [Портфолио](https://lenar123445.github.io/)

Vue 3, Vite и JavaScript. В корне находится сборка GitHub Pages, исходные компоненты — в [_source/src](_source/src).

## Локальный запуск

Из корня репозитория в Bash с Node.js 22.12+ выполните

```sh
cd _source
mkdir -p public
cp ../*.webp ../*.jpg ../icon.svg ../m.woff2 ../OFL.txt public/
npm install
npm run dev
```

Команда `npm run build` создаёт каталог `dist`. Для публикации скопируйте его содержимое в корень репозитория и обновите ветку main. Шрифт Manrope распространяется по [SIL OFL](OFL.txt).
