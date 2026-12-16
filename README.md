# Benjamín Paredes Brain · Portfolio

English-language portfolio built with Next.js, React, Tailwind CSS and Three.js.

## Local review

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To enable the contact form, copy `.env.example` to `.env` in the project root and fill in all four values.

## Static build

```sh
npm run lint
npm run build
python -m http.server 4173 --bind 127.0.0.1 --directory out
```

Open [localhost:4173](http://127.0.0.1:4173). Next.js exports the site to `out/`. The static export is the deployment artifact.

Set the four contact variables before building. Next.js embeds these public values into the static build. Use the reCAPTCHA v2 site key and the EmailJS public key.

| Variable | Value |
| --- | --- |
| `NEXT_PUBLIC_CAPTCHA` | reCAPTCHA site key |
| `NEXT_PUBLIC_EMAIL_SERVICE` | EmailJS service ID |
| `NEXT_PUBLIC_EMAIL_TEMPLATE` | EmailJS template ID |
| `NEXT_PUBLIC_EMAIL_KEY` | EmailJS public key |
