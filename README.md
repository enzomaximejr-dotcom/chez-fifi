# CHEZ FIFI website (DEMONSTRATION)

Open `index.html` to preview. Pure HTML, CSS and JavaScript, no paid services.
Kigali Downtown, Door 36 · 0788 593 313 · jukundase@gmail.com

## 1. Edit your products (script.js, top of file)
- `CONFIG`: WhatsApp number, delivery text, optional delivery zones and fees.
- `PRODUCTS`: one block per product. Set name, price (number in RWF or `null`), sizes and colors
  (only real ones; `[]` hides the selector), description, category and `isNew`.
- Photos: put your own pictures in `images/` and use the file names `p1.jpg` ... `p8.jpg`,
  `hero.jpg`, `col1.jpg`-`col3.jpg`, `about.jpg`. They replace the placeholder artwork automatically.
  Use only photos of your real products, or free stock (Unsplash, Pexels) clearly not shown as your stock.
  Resize to about 1400px wide, under 300 KB.
- Special offer, opening hours, about text and collection names: yellow `[EDIT]` notes in `index.html`.

## 2. Activate email delivery (free, FormSubmit)
1. Publish the site, open it, and send one test through each form.
2. FormSubmit emails **jukundase@gmail.com** an activation link. Click it (check Spam).
3. After that, messages arrive in that inbox. Before activation the site shows "NOT sent" and never
   claims success falsely. Forms do not work from a local file, only from the live site.

## 3. Demonstration mode
The site is marked as a demo (banner, `noindex` tag in `index.html`, and `Disallow: /` in `robots.txt`).
When Chez Fifi authorises publication: delete the banner `<div class="demo">`, the `noindex` meta line,
change `robots.txt` to `Allow: /`, and update the domain in `index.html`, `sitemap.xml`, `robots.txt`.

## 4. Free hosting
**GitHub:** New repository (public), Add file > Upload files, drag in everything in this folder, Commit.
**Cloudflare Pages:** dash.cloudflare.com > Workers & Pages > Create > Pages > Connect to Git > choose the repo.
Framework: None. Build command: empty. Output directory: `/`. Deploy for a free `.pages.dev` address.

## 5. Custom domain
A domain costs about $10 a year from a registrar. In Cloudflare Pages open your project > Custom domains >
Set up a domain and follow the DNS steps. HTTPS is automatic. Then submit `sitemap.xml` to Google Search Console.
