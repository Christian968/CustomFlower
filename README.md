# Custom Flower

A small, minimalist website for making a digital bouquet and giving it to
someone, with a letter and photos. There is no server, no account and no
database. The whole gift is packed into the link.

## What you can do

- Build a bouquet from 9 hand-drawn flowers, in 8 colors, then drag, resize
  and recolor each one.
- Choose a wrapping: paper, glass vase, jar or basket.
- Add birth-month flowers for you and your partner, or the flower of the day.
- Write a letter on six paper styles in four handwriting styles, with an
  optional wax seal or postage stamp monogram.
- Add photos as polaroids or a photo strip, with captions. You can also put
  a tiny photo in the center of a flower.
- Pick an occasion theme: Classic, Valentine, Birthday, Anniversary,
  I'm sorry, Spring or Holiday.
- Switch to a pressed-flower illustration style.

## Sending it

- Create a share link that opens as a sealed envelope.
- Optional delivery date, with a countdown until it can be opened.
- Optional password. The bouquet, letter and photos are encrypted in the
  link (AES-GCM, key derived with PBKDF2).
- QR code for the link, when it is short enough.
- Slow reveal: flowers appear one by one, then the letter fades in.
- Read-aloud button using the browser's built-in voice.
- Optional reply: the recipient can build a bouquet back.

## Keeping it

- Save the bouquet as an image.
- Print a card: bouquet on the front, letter, photos and QR on the back.
- Download an offline copy: one HTML file that opens the gift with no site
  needed.

## How it works

Plain HTML, CSS and JavaScript. No build step, no dependencies to install.

- The bouquet, letter and photos are saved as JSON, compressed with the
  browser's CompressionStream, optionally encrypted, and stored in the URL
  after the `#`. That part is never sent to a server.
- Photos are resized in the browser before they go into the link, so more
  photos mean a longer link.
- Flowers are drawn as SVG. The QR code uses
  [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator)
  (MIT), included as `qrcode.js`.
- Drafts are saved in the browser's localStorage.

## Run it

Open `index.html`, or host the folder anywhere that serves static files,
such as GitHub Pages.

Passwords and the offline copy need the site to be opened over https.

## Limits

- The delivery date is a gentle lock, not a security feature. Without a
  password, someone who reads the link's contents could open it early.
- A forgotten password cannot be recovered.
- Links with several photos can be too long for some chat apps and for QR
  codes.
- The script and handwriting fonts load from Google Fonts. Offline, they
  fall back to plain fonts.

## Files

- `index.html`: page structure
- `style.css`: styling
- `app.js`: everything else
- `qrcode.js`: QR code library (MIT)
