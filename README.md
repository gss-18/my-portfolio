# my-portfolio

Personal site of Trivikram Sridevi, Data Scientist & Applied AI Engineer. Live at [gsstrivikram.vercel.app](https://gsstrivikram.vercel.app).

## Run it

Requires Node 20.9+ (see `.nvmrc`).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things live

| Path | What |
|---|---|
| `data/site.js` | All content: projects, journey timeline, skills, chat answers, links |
| `components/` | `Nav`, `Hero` + `Chat` (the scripted "tiny agent"), and `Sections` |
| `styles/globals.css` | The whole design, with light and dark themes as CSS variables |
| `public/projects/` | Project card images |

To update the site, edit `data/site.js`. Layout code rarely needs to change.

Built with Next.js 16 (pages router) and React 19. No CSS framework, no animation library.
