# Blueprint Technologies cc

Marketing website for Blueprint Technologies cc, a scaffolding, welding, lifting
and industrial coatings contractor based in Walvis Bay, Namibia.

Reg No: CC/2026/11950

## Stack

Plain HTML, CSS and JavaScript. No build step and no dependencies.
Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

## Structure

```
index.html        Home
about.html        Introduction, vision, mission, quality policy
services.html     Five service disciplines in detail
safety.html       Health and safety approach and inspection regime
contact.html      Details, quotation form and map
assets/css        Design system
assets/js         Navigation, scroll reveal, counters, form handling
assets/img        Logo and favicons
assets/docs       Company profile PDF
brand/            Original client source files
```

## Design system

Defined as custom properties in `assets/css/styles.css`.

| Token     | Value     | Use                     |
| --------- | --------- | ----------------------- |
| `--navy`  | `#0B3468` | Brand, taken from logo  |
| `--amber` | `#E8A317` | Accent, rules, numbers  |
| `--ink`   | `#10151C` | Headings                |
| `--slate` | `#5A6676` | Body copy               |

Type is Barlow Condensed for display and Inter for body.

Rules kept throughout: no gradients, no emoji (SVG icons only), light theme,
short copy.

## Photography

Section and card photography is loaded from the Unsplash CDN. To make the site
fully self contained, download each `images.unsplash.com` URL into
`assets/img/` and update the `src` attributes.

## Contact form

`contact.html` has no backend. The form composes a `mailto:` draft addressed to
`btechnam@gmail.com`. Swap this for a Node and Express endpoint with Nodemailer
if the client wants submissions delivered server side.

## Outstanding

- No telephone number was supplied in the company profile. Add it to the top
  bar, the contact page and the footer once the client provides one.
- Confirm the final domain, then update `robots.txt` and `sitemap.xml`.
