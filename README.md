# Palace wedding invitation

Use Node.js 22.12 or later. In the folder containing package.json run:

    npm install
    npm run dev

Open the URL printed by Vite. Run npm run build for a static production build
in dist, or npm run preview to serve the finished build.

The names, date, ceremony time (24-hour local time in India), venue, story and
festivity details are editable in src/content.js. The countdown follows the
ceremony time in India regardless of the visitor's timezone. Set demo to false
after confirming the schedule. Photographs are in public/photos. PHOTOS.md lists
the demonstration image sources.

Click or tap the full-screen doors to open. After the reveal, scroll down to
the countdown. Both photo galleries support horizontal touch or trackpad
scrolling, mouse drag, keyboard arrows and previous/next buttons.
The venue includes a photograph, an embedded map and Google Maps directions.

The build writes sharing metadata directly into dist/index.html. The preview
image is public/photos/you-are-invited.jpg. When publishing on another domain,
set VITE_SITE_URL in .env to the public invitation URL and rebuild.
