# AIMR Cleaning Services

A React and Vite corporate website with services, projects, clients and contact pages. Cleaning services, project concepts and client names are illustrative and unconfirmed; contact details await confirmation. The contact form is intentionally disabled and does not submit messages.

## Development

Use a Node.js version supported by the installed Vite release. From this directory:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite.

## Checks and production build

```sh
node --test tests/*.test.mjs
npm run lint
npm run build
npm run preview
```

The production build is written to `dist/`. Configure your hosting server to serve `index.html` for application routes so direct visits and refreshes work.

