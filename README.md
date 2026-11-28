# Jirani Hub

A community hub: services, volunteering, chamas, Girl Talk, Men's Corner, Digital Mums and Kids Corner.
Plain HTML, CSS and JavaScript. No build step. Open `index.html`, or host free on GitHub Pages or Netlify.

## One file per person

| File | Owner task |
|---|---|
| `js/core.js` | Shared tools (storage, router, discussion board). Backend swap goes here. |
| `css/styles.css` | Look and feel |
| `js/sections/home.js` | Landing page |
| `js/sections/services.js` | Job requests and helpers. Replace the simulated reply with real alerts (SMS/WhatsApp) |
| `js/sections/volunteer.js` | Clean-ups, tree planting, volunteer hours |
| `js/sections/chamas.js` | Chama records, rotation, member statements |
| `js/sections/girltalk.js` | Women's space, moderation |
| `js/sections/mencorner.js` | Men's space, mental health resources |
| `js/sections/digitalmums.js` | Online income tips, tutorials |
| `js/sections/kids.js` | Games, riddles, playdates (parent-supervised) |

Each corner is one `Hub.register({...})` call, so people can work in parallel without merge conflicts.

## Next steps
1. Data is saved in each phone's browser (`localStorage`) so people do not see each other's posts yet. Swap `store` in `core.js` for Firebase or Supabase to share data.
2. Add real sign-in (phone number or Google) in place of the name prompt.
3. Add moderation: report buttons and an admin role.
4. Add Swahili/Sheng translations.
