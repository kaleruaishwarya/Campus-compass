# Campus Compass

A campus services finder for students at IIT (ISM) Dhanbad. React and Vite, with no other runtime libraries. The Inter font is bundled.

**Service details are sample content.** Confirm every procedure, location, timing and contact with the office before real students use it.

## Open it

- **Just look:** double-click `open-me.html`. The whole site is in that one file.
- **Edit it:** install Node 22 or newer, then run:

```
npm install
npm run dev
```

- **Put it online:** run `npm run build`, then upload `dist/index.html` to GitHub Pages, Netlify or any static host.

## Where things are

| To change | Edit |
|---|---|
| Services, documents, steps, checklists | `src/data/services.js` |
| Colours, spacing, corners | the tokens at the top of `src/styles.css` |
| Header pictures | `src/components/Scene.jsx` |
| Interface text and languages | `src/lib/i18n.js` |
| Search rules | `src/lib/search.js` |
| Screens | `src/screens/` |
| Shared components | `src/components/ui.jsx` |

### Use your real photos

Put the image in `src/assets/`, then in `Scene.jsx`:

```js
import library from '../assets/library.jpg';
const PHOTOS = { library };
```

Use the service's id as the key, for example `'hostel-office': hostelPhoto`.

## Match it to Figma

1. In Figma, select a layer and read its exact values in the right-hand panel.
2. Copy those into the tokens at the top of `src/styles.css`. The current values were measured from a small screenshot, so small differences are likely.
3. To show the finished site in your Figma file, take screenshots at 390 px and 1280 px wide and place them beside your original frames. An HTML-to-Figma plugin can also import the live page as layers.
4. Link the live site from your Figma prototype: select a button, add an interaction and choose **Open link**.

## Saved data

Each checklist has its own `localStorage` key, such as `campus-compass:checklist:library`. Nothing leaves the browser.

## Before you submit

Interview at least three students, run both test rounds, and record the results on the Research page. Then use **Copy all notes as text** and update `src/screens/CaseStudy.jsx` with what you found.
