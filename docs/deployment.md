# Deployment

DesignQuest is prepared for static Vercel deployment.

## Build Settings

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

## SPA Routing

`vercel.json` includes a rewrite from `/(.*)` to `/` so nested routes such as `/workspace/test` and `/report` can be opened directly or refreshed.

## Vercel Web Dashboard Steps

1. Import the project repository in Vercel.
2. Confirm framework preset is Vite.
3. Confirm build command is `npm run build`.
4. Confirm output directory is `dist`.
5. Deploy.
6. After deployment, open `/`, `/challenge`, `/workspace/empathize`, `/workspace/test`, `/report`, and `/docs` directly.

No environment variables, API keys, database, authentication service, or paid external service are required.
