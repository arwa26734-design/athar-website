# ATHAR project guide

- This is a static HTML5, CSS3, and vanilla JavaScript project. `netlify.toml` publishes the root with no build command. Do not introduce a framework, TypeScript, a database, or a backend without an explicit scope change.
- Public route shells are in the root. `admin/` contains independent route shells for the demo dashboard. `js/public.js` renders public UI; `js/admin.js` and `js/admin-schema.js` render the dashboard and its management forms.
- `js/data.js` holds sample entities, `js/demo-store.js` is the session-only demo state adapter, and `js/ui.js` holds shared markup utilities. Dashboard roles preview UI behavior, not real authentication or authorization. Do not store real credentials or sensitive records in the browser.
- Keep Arabic the default. Use `{ ar, en }` for localized content, preserve the public `lang` query parameter, and use logical CSS properties for bidirectional layouts. Escape dynamic HTML text and attributes; validate URLs before using them.
- `css/site.css` defines theme tokens and shared components; `css/admin.css` adds admin layouts. Keep purple and blue primary and green an accent. `images/` contains the brand mark and original artwork; raster assets use Netlify’s Image CDN with a local fallback.
