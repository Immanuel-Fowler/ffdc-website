# Family Focus Development Center website

A one-page website for Family Focus Development Center (FFDC), a nonprofit in Newark, Delaware that offers supplemental education and family coaching.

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

## Search engines (SEO)

- `index.html` has the page title, description, canonical address, sharing tags (Open Graph and Twitter) and schema.org details for Google.
- `robots.txt` and `sitemap.xml` tell search engines what to crawl. Submit the sitemap in Google Search Console.
- Old addresses from the previous site (for example `/about-us`, `/our-services`, `/volunteers`, `/donate-now`, `/contact-us`) have small pages that send visitors to the matching section of the home page. `404.html` does the same for any other old link and shows a friendly "page not found" message otherwise.
- `favicon.ico`, `icon-512.png` and `apple-touch-icon.png` are the browser and phone icons, made from the logo. `og-image.png` is the picture shown when the site is shared.
