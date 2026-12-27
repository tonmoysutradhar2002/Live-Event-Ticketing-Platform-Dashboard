# Live Event Tickets: web app

The web app of the Live Event Ticketing Platform. Next.js (App Router) and TypeScript in strict mode, with Redux
Toolkit Query for the API calls and Tailwind CSS.

## Setup

Requires Node.js 20+ and the
[backend](https://github.com/tonmoysutradhar2002/Live-Event-Ticketing-Platform-Backend).

```sh
npm install
cp .env.example .env.local    # NEXT_PUBLIC_API_URL=http://localhost:1100
npm run dev                   # http://localhost:3333
```

| Script              | What it does              |
| ------------------- | ------------------------- |
| `npm run dev`       | Start in development mode |
| `npm run build`     | Build for production      |
| `npm start`         | Start the built app       |
| `npm run typecheck` | Check the types           |
| `npm run lint`      | Check the code            |

## Folders

| Folder               | Content                         |
| -------------------- | ------------------------------- |
| `src/app/(auth)`     | Login, sign up, password reset  |
| `src/app/(main)`     | The pages with header and footer |
| `src/Components`     | Shared components               |
| `src/redux/features` | The API calls, one file per topic |

## Sign-in

The backend uses JWT, because the web app and the API are on different origins and the WebSocket needs the same login.
The access token and the refresh token are kept in `localStorage`. When the access token has expired, the app gets a new
one with the refresh token and repeats the request.

The trade-off: a script that is injected into the page could read the tokens. React escapes all text and the app loads no
scripts from other sites, which lowers that risk. An `httpOnly` cookie would be safer, but needs CSRF protection and
the same site for both apps.
