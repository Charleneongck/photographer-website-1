# Charlene Ong, photographer website

A one-page static site (plain HTML and CSS, no build step).

## Files
- `index.html` the page
- `styles.css` all styling (dark theme and scroll animations)
- `script.js` scroll reveal logic
- `images/` portfolio photos
- `vercel.json` Vercel settings

## Deploy on Vercel
1. In Vercel, choose **Add New > Project** and import this repo.
2. Framework Preset: **Other**. Leave the build command and output directory empty.
3. Deploy. Every push to `main` redeploys automatically.

## Adding photos
Put a file in `images/` and replace one of the `.slot` placeholders in `index.html` with:

```html
<img src="/images/your-photo.jpg" alt="Describe the photo" width="1200" height="1500">
```

Portfolio images display at a 4:5 ratio. About 1600px on the long side is plenty.

## Still to fill in
- Studio address in the contact section (`index.html`)
