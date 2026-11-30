# Personal Website

https://www.stikarmichal.cz

## Struktura

- `index.html` – současná verze webu
- `new/index.html` – nová verze, dostupná na `/new/`
- `src/scss/` – zdrojové styly (abstracts, base, layout, components, sections)
- `assets/css/main.css` – zkompilované styly, commitují se
- `assets/js/` – JavaScript jako ES moduly, vstupní bod `main.js`
- `img/web/` – optimalizované fotky

## Vývoj

```
npm install
npm run watch
npm run serve
```

Web se nasazuje přes GitHub Pages přímo z větve, bez build kroku. Po úpravě SCSS je proto nutné spustit `npm run build` a commitnout `assets/css/main.css`.
