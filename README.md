# Family Focus Development Center website

A one-page website for Family Focus Development Center (FFDC), a nonprofit in Wilmington, Delaware that offers supplemental education and family coaching.

It's plain HTML, CSS and JavaScript, with no build step and nothing to install.

## Files

- `index.html`: the page and all of its content
- `styles.css`: colors, fonts and layout (teal, green and red; Space Grotesk and Inter from Google Fonts)
- `app.js`: the phone menu, menu highlighting, the programs filter and the donate pop-up
- `logo.png`, `charles.jpg`, `sansei.jpg`: the logo and founder photos

## Run it locally

Open `index.html` in a browser, or serve the folder with any static server, for example:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Notes

- The contact and volunteer buttons open FFDC's Google Form in a new tab.
- Online donations are turned off for now: the Donate buttons show a "temporarily disabled" message.
- The site can be hosted on any static host, such as GitHub Pages.
