# Portfolio

Personal portfolio built with React, Vite, and Tailwind CSS.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

The production output is generated in `dist/`.

## Deploy to Vercel

This project includes [vercel.json](README.md) settings for a standard Vite static deploy.

### Dashboard flow

1. Push this project to GitHub.
2. In Vercel, click `Add New` -> `Project`.
3. Import the repository.
4. Set the project root to `portfolio` if your repository root is `E:\portfolio-project`.
5. Deploy.

### CLI flow

```bash
npm install -g vercel
vercel
```

When prompted:

1. Link to your Vercel account.
2. Confirm the current directory is `portfolio`.
3. Use the detected Vite settings.
4. Run `vercel --prod` for a production deploy.

## Notes

- No backend is required for this site.
- The current Vite config works for Vercel without a custom `base` path.
- If you add a contact form later, static providers like Formspree or Web3Forms will still work on Vercel.
