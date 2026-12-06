# ATHAR | أثر

ATHAR is an Arabic-first cultural studio website with an English edition and a separate Arabic administration preview. It uses HTML5, CSS3, and vanilla JavaScript ES modules. No framework, build step, backend, or database is required.

## Run locally

Serve the project root with a static HTTP server; ES modules will not load correctly over `file://`. For example, if Python 3 is available, run `python3 -m http.server 8000`, then open `http://localhost:8000`. Netlify serves the root directly. Images fall back to their local WebP files when the Netlify Image CDN is unavailable.

## Explore the demo

- The home page opens in Arabic and RTL. The English switch uses `?lang=en`, which follows public navigation and works in shared links.
- Open `/admin/login.html` and choose **مدير الموقع** (Administrator) or **محرّر المحتوى** (Content Editor). Each role demonstrates a different set of controls. No credentials or real accounts are involved.
- Edit content, open the public site in the same tab, or submit a fictional message from the contact page and return to the dashboard’s messages section. Changes and uploads last for the current browser tab session and never publish to other visitors. Do not enter real or sensitive information.
- Contact details, social destinations, partner identities, and the initial news and events are placeholders. Review and replace them before public use.

## Backend handoff

`js/data.js` defines sample pages, services, partners, news, contact messages, users, settings, and media. Content records use stable IDs, Arabic and English fields, and image references; articles also use publication state, date, and type. `js/demo-store.js` isolates the session-scoped preview state. Replace this adapter with authenticated Node.js endpoints and MySQL-backed records, add server-side authorization, and connect media and contact delivery before using the administration interfaces in production.
