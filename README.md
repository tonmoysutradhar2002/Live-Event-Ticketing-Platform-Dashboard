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
| `src/hooks`          | Live seat map, hold, countdown  |
| `src/redux/features` | The API calls, one file per topic |

## Sign-in

The backend uses JWT, because the web app and the API are on different origins and the WebSocket needs the same login.
The access token and the refresh token are kept in `localStorage`. When the access token has expired, the app gets a new
one with the refresh token and repeats the request.

The trade-off: a script that is injected into the page could read the tokens. React escapes all text and the app loads no
scripts from other sites, which lowers that risk. An `httpOnly` cookie would be safer, but needs CSRF protection and
the same site for both apps.

## Hold and payment

- "Hold seats" sends an `Idempotency-Key`. Trying again with the same seats sends the same key, so a lost answer cannot
  make a second hold.
- The countdown uses the time of the server, not the clock of the computer, and is still right after a refresh.
- The booking page asks the backend every 2 seconds until the payment and the tickets are confirmed. Coming back from the
  payment page does not mean that the booking is paid; only the backend decides that.
- "Cancel seats" shows the refund of every seat before the customer confirms. The amounts are loaded again when the form
  opens, because the refund gets smaller as the event comes closer. The backend calculates the final refund.

## Sales page

An organizer opens an event and sees its sales: revenue per day, seats sold per section, payment problems and the booking
list with search. The days are business days in Dhaka. The chart has a table with the same numbers, for keyboards and
screen readers. Only the backend decides who may see it: customers get 403, other organizers 404.

## Live seat map

The seat map is loaded over HTTP together with a version number, and every WebSocket message carries the next number.

- The next number is one higher: the change is applied to the map.
- The number is higher than that, or higher after a reconnect: messages were missed, so the whole map is loaded again.

Long rows scroll sideways on a phone, so a seat stays big enough to tap. With the keyboard, Tab goes to the map and the
arrow keys, Home and End move between the seats. Every seat state has its own icon, not only a colour.
