# Mohammod Hossain Chowdhury — Portfolio

A one-page portfolio site (HTML/CSS/JS, no build step) with a built-in admin
panel for editing the content.

## Files

```
index.html      → the public portfolio page
admin.html      → the admin panel used to edit content
css/style.css   → shared design system
css/admin.css   → admin-panel-only styles
js/data.js      → all your content lives here (single source of truth)
js/main.js      → renders index.html from data.js
js/admin.js     → powers the admin panel
```

## Run it locally

Just open `index.html` in a browser — no server or build tools required.
(If your browser blocks local file loading for the fonts/scripts, run a
quick local server instead, e.g. `python3 -m http.server` from this folder,
then visit `http://localhost:8000`.)

## Editing your content

You have two options:

**Option A — Edit `js/data.js` directly.** It's a single plain JavaScript
object. Open it in any text editor, change the values, save, and refresh
`index.html`.

**Option B — Use the admin panel.** Open `admin.html` in your browser.
Every field is editable through a form — profile info, skills, experience,
education, training, projects, languages, and interests. Changes auto-save
to your browser's local storage as you type, so you can click
"← Back to portfolio" any time to preview them live.

**Important:** because GitHub Pages only serves static files, there's no
database behind the admin panel — the auto-save is local to your browser
only, for previewing. To make edits public:

1. Make your changes in `admin.html`.
2. Click **"Export data.js"** — this downloads the updated file.
3. Replace the old `js/data.js` in this folder with the downloaded one.
4. Commit and push to GitHub (see below).

## Deploying to GitHub Pages (free)

1. Create a new repository on GitHub (e.g. `portfolio`).
2. Push this folder's contents to it:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub, go to your repo → **Settings → Pages**.
4. Under "Build and deployment", set **Source** to "Deploy from a branch",
   choose branch `main` and folder `/ (root)`, then **Save**.
5. After a minute, your site will be live at:
   `https://<your-username>.github.io/<repo-name>/`
   (If your repo is named `<your-username>.github.io`, it will be live at
   `https://<your-username>.github.io/` directly.)

Whenever you want to publish new content: edit via `admin.html`, export
`data.js`, replace the file, then `git add . && git commit -m "Update content" && git push`.

## Notes

- Your CV included some sensitive personal details (National ID, religion,
  marital status, physical description, salary figures, family members'
  names, and a reference's personal contact info). These were intentionally
  **left out** of the public site. Add them back in `js/data.js` /
  `admin.html` only if you're sure you want that information public.
- To add a profile photo, either paste an image URL into the "Photo URL"
  field in the admin panel, or host an image in an `img/` folder in this
  repo and reference it as `img/photo.jpg`.
- To add a downloadable résumé, upload a PDF to the repo (e.g.
  `files/resume.pdf`) and set the "Résumé/CV URL" field to that path.
