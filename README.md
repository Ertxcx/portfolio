# Portfolio — M. Zulkarnain Imam Ibadurrahman R

My personal site: **https://mziir.vercel.app**

A small static site with no build step: plain HTML, CSS and JavaScript, with pixel-art icons drawn as SVG.

| File | What it is |
|---|---|
| `index.html` | Home page. All its text lives in the `SITE` block near the bottom. |
| `about.html` | About page, written as plain HTML. |
| `style.css` | Styles for both pages, including the icon animations. |
| `pixel.js` | Pixel-art icons and their hover/click behavior. |
| `theme.js` | Dark/light switch, remembered between visits. |
| `favicon.svg` | Tab icon. |
| `resume.pdf` | Resume download. |

## Run it locally

Any static file server works, for example:

```sh
python -m http.server 5500
```

then open http://localhost:5500.

## Deploy

Hosted on Vercel:

```sh
npx vercel@latest deploy --prod
```
