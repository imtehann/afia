# for you ♡

A love-letter website: a flower made of code, three bouquets in new colours (coral lilies, blue roses and pink peonies, lavender daisies and sunflowers) with 23 cute quotes, drifting petals,
a locked page (password), then the letters rearrange into an envelope and the letter slides out.
Soft romantic music is generated live in the page, so there is no audio file to upload.

## Put it online (GitHub Pages)
1. Go to github.com → **New repository** → name it (e.g. `for-you`) → set it to **Public** → Create.
2. Click **uploading an existing file**, drag in **`index.html`** (not the folder) and `README.md`, then **Commit changes**.
   `index.html` must sit at the top level of the repo.
3. Open **Settings → Pages**. Under *Build and deployment* choose **Deploy from a branch**,
   pick **main** and **/ (root)**, then **Save**.
4. Wait 1–3 minutes. Your link is `https://<your-username>.github.io/<repo-name>/`.

## Customise
- **Password:** `var PASSWORD='afia'` in the `<script>`.
- **Quotes:** the `Q` list (tap the screen on the bouquet page for a random one).
- **Flower colours:** the `PAL` object (each flower has 3 colours: outer, inner, centre/tip).
- **Letter:** the `<p>` blocks inside `<article class="paper">`.
- **Bouquets:** the `BQ` object (flower types, positions, wrap colours).
- **Music:** the `CHORDS` and `MEL` lists. Music starts on her first tap; the ♪ button turns it off.

The password is a sweet gate, not real security: anyone can read it in the page source.
