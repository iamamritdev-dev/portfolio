# Amrit K.C. — Portfolio

A cinematic, responsive portfolio for Amrit K.C., built with semantic HTML, CSS, and lightweight vanilla JavaScript.

## Preview

Open `index.html` in a browser or serve the directory with any static web server. The static site has no compile or dependency-install step.

## Structure

- `index.html` — full-screen portrait hero, crawlable project content, SEO metadata, and Person/ProfilePage/CreativeWork structured data
- `about.html` — standalone About page with canonical, social metadata, and AboutPage structured data
- `css/style.css` — responsive editorial design system, project carousel, and reduced-motion-aware animations
- `js/data.js` — project names, descriptions, screenshots, and links used by the carousel controls
- `js/main.js` — mobile navigation, character reveals, project carousel enhancement, scroll motion, and pointer interaction
- `assets/` — supplied portrait, original project screenshots, and site icon
- `robots.txt` and `sitemap.xml` — crawler access policy and the canonical public pages

The project showcase restores the four projects with live links in the previous portfolio: NEBmitra, GPA Calculator, Flappy Game, and Bubble Game. Source links are included when the corresponding public GitHub repository is available. The additional public Sajilo Site repository is linked as source-only; no live URL is claimed. Unlinked concept/template cards and private repositories are not presented as public work.

## Search indexing

The canonical host used by page metadata and the sitemap is `https://amritkc.com.np/`. Keep that host as the single HTTPS version in the hosting or DNS/CDN configuration, redirecting alternate host and protocol versions to it. Deploy `robots.txt`, `sitemap.xml`, and the complete `assets/` directory at the site root. After deployment, submit `https://amritkc.com.np/sitemap.xml` in Google Search Console and inspect both the homepage and About page URL.