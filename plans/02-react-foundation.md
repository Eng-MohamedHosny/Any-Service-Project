# Subplan: React Foundation

## Objective

Create a reproducible React, Tailwind CSS, and Sass application without changing the current site yet.

## Tasks

- Add Vite and React dependencies.
- Add React Router.
- Add Tailwind CSS and Sass configuration.
- Add linting, formatting, and test scripts.
- Create the initial `src/` directory structure.
- Configure `main.jsx`, `App.jsx`, and route-level page placeholders.
- Configure `lang="ar"` and `dir="rtl"` at the document level.
- Import local fonts from the repository.
- Add a minimal global stylesheet and Tailwind entry file.
- Add asset import conventions that work in development and production builds.
- Add route-level lazy loading after the initial routes are stable.

## Initial Scripts

The project should provide equivalents of:

```text
npm run dev
npm run build
npm run preview
npm run test
npm run lint
```

## Exit Criteria

- A clean install is reproducible from the manifest and lockfile.
- Development mode loads the React shell.
- Production build succeeds.
- Local fonts render correctly.
- Tailwind utilities and Sass both compile.
- No legacy page behavior has been changed.
