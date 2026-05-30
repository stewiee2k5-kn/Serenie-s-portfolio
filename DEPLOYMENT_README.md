# Deploy this Figma Make export

This project is a Vite + React site exported from Figma Make.

## Recommended: deploy on Vercel

1. Install Node.js 20 or newer.
2. Open this folder in VS Code or Terminal.
3. Run `npm install`.
4. Run `npm run dev` to preview locally.
5. Push the folder to a GitHub repository.
6. Import the repository in Vercel.
7. Use these build settings:
   - Framework: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
8. After deployment, open the Vercel project. Go to Settings > Domains. Add your custom domain.
9. Copy the DNS records Vercel shows into your domain registrar.

## Netlify alternative

1. Push this folder to GitHub.
2. Add a new site in Netlify from Git.
3. Use these build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. In Netlify, go to Domain management and add your custom domain.
5. Copy the DNS records Netlify shows into your domain registrar.

## Files added for deployment

- `vercel.json`: makes direct project links work on Vercel, for example `/projects/name`.
- `netlify.toml` and `public/_redirects`: make direct project links work on Netlify.
- `package.json`: includes React and React DOM as installable dependencies.
- `index.html`: changed robots from `noindex, nofollow` to `index, follow` so search engines may index the portfolio.
