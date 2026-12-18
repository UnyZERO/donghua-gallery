# ✦ Heavens of Donghua — Photo Gallery

A curated Donghua photo gallery — characters, mythical creatures, scenes, cosplay and series posters.

## 🚀 Deploy on GitHub Pages

1. Create a new repo (e.g. `heavens-of-donghua`).
2. Upload these files: `index.html`, `style.css`, `data.js`, `app.js`.
3. Create a folder named `photos/` (empty is fine for now).
4. Go to **Settings → Pages → Source: main branch → / (root)** → Save.
5. Your site goes live at `https://<your-username>.github.io/heavens-of-donghua/`.

## 🖼️ Adding your own photos

1. Drop the image file into `photos/` (e.g. `photos/xiao-yan.jpg`).
2. Open `data.js` and add an entry inside `photos: [ ... ]`:

```js
{
  id: 'p999',
  title: 'My Photo',
  series: 'Battle Through the Heavens',
  category: 'character',   // character | creature | scene | cosplay | poster | gif
  url: 'photos/xiao-yan.jpg',
  ratio: 0.8,              // width / height  (4:5 portrait = 0.8, 16:9 = 1.78)
  tags: ['xiao yan', 'fire', 'character'],
  description: 'Short description here.'
}