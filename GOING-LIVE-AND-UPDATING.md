# LetsGoWild — Going Live & Staying Updated

This is your reference for two things: getting the site live today, and maintaining/ranking it yourself going forward, with zero coding beyond copy-paste.

---

## Part 1: Going Live (today, free)

You have a folder with these files:
```
index.html
robots.txt
sitemap.xml
blog/
  index.html
  tanzania-safari-cost-breakdown.html
  post-template.html
images/   (empty for now — see Part 2)
```

### Fastest path: Netlify (free, live in ~2 minutes)

1. Go to **netlify.com** and sign up (free, no credit card needed)
2. Once logged in, go to **app.netlify.com/drop**
3. Drag your whole site folder onto the page
4. Netlify gives you a live URL immediately, like `https://letsgowild-xyz123.netlify.app`

That's genuinely a live website. But drag-and-drop means every future update requires re-dragging the whole folder — fine for day one, annoying long-term. For that reason, do the next step too.

### The sustainable setup: connect Netlify to GitHub (so you can edit from any browser, no re-uploading)

1. Create a free account at **github.com**
2. Create a new repository (call it `letsgowild-site`), and upload your whole folder to it (GitHub's web interface has an "upload files" button — drag your folder contents in, no command line needed)
3. In Netlify, go to **Add new site → Import an existing project → GitHub**, connect your GitHub account, and select the `letsgowild-site` repo
4. Netlify will auto-detect it's a static site and deploy it — and from now on, **any time you edit a file directly on GitHub's website and save it, Netlify automatically redeploys the live site within a minute or two**

This means your actual day-to-day workflow becomes: log into GitHub in a browser → click the file you want to change → click the pencil/edit icon → make your change → commit → live site updates itself. No local software, no developer.

### Custom domain (optional, ~$10–15/year)

The free `.netlify.app` URL works fine to start. When ready for `letsgowild.co.tz` or `.com`:
1. Buy the domain through a registrar (Namecheap, GoDaddy, or a Tanzanian registrar for `.co.tz`)
2. In Netlify, go to **Domain settings → Add custom domain**, and follow their instructions to point your domain's DNS to Netlify
3. Netlify provides free HTTPS automatically once connected — important, since Google penalizes non-secure sites in rankings

### Immediately after going live

- **Google Search Console** (free, search "Google Search Console"): add your site, verify ownership (Netlify/your registrar will give you a verification method), then submit your sitemap: `https://yourdomain.com/sitemap.xml`. This tells Google your pages exist and to crawl them.
- **Google Business Profile** (free, search "Google Business Profile"): create a listing for LetsGoWild as a tour operator in Arusha. This is what makes you show up in Google Maps and the local map-pack results — often more valuable for a small operator than organic blog ranking alone.

---

## Part 2: Updating Photos

**Where images live:** the `images/` folder in your site. Right now the site uses placeholder color blocks (the gradient boxes) instead of real photos — intentional, so nothing looks broken before you have real content.

**Naming matters for SEO.** Don't upload `IMG_4821.jpg`. Name files descriptively with hyphens:
- `serengeti-lion-sighting-game-drive.jpg`
- `ngorongoro-crater-sunrise-safari.jpg`
- `letsgowild-founder-guide-arusha.jpg`

Google's image search reads filenames and alt text as ranking signals — generic camera-roll names are a wasted opportunity.

**Before uploading, compress every photo.** Use **tinypng.com** (free, drag and drop) — safari photos straight from a phone or camera are often 4–8MB, which will slow your site down badly on mobile, and page speed is a real Google ranking factor. Aim for under 300–400KB per image after compression.

**To actually swap a placeholder for a real photo:** upload your compressed, well-named image into the `images/` folder (via GitHub's upload button), then replace a placeholder block in the HTML. For example, in `index.html`, find a block like this:

```html
<div class="story-still"><span class="timecode">03:14 — SERENGETI</span></div>
```

Replace it with:

```html
<div class="story-still" style="background-image:url('/images/serengeti-lion-sighting-game-drive.jpg'); background-size:cover; background-position:center;">
  <span class="timecode">03:14 — SERENGETI</span>
</div>
```

Do this for each placeholder as you get real photos: the three story cards, the four gallery slots, and the founder photo. There's no need to do them all at once — swap them in as real content comes in from trips.

---

## Part 3: Adding New Blog Posts

You have a ready-to-use template: **`blog/post-template.html`**. Every time you want to publish a new post:

1. **Duplicate** `post-template.html` and rename the copy to match your topic, using hyphens and no spaces — e.g. `kenya-vs-tanzania-safari.html`. This filename becomes part of your URL, so make it match what people would actually search.
2. **Open the new file and fill in every placeholder** marked in capital letters (title, description, category tag, date, body content). The comments inside the file explain the structure to follow.
3. **Write the post itself** following the guidance in the template comments: answer the question in the first paragraph, use `<h2>` for each section, keep paragraphs short, include a WhatsApp CTA box partway through and at the end.
4. **Add it to `blog/index.html`** — copy the commented template block near the top of the post list, fill in the title/summary/date, and point the link at your new file.
5. **Add it to `sitemap.xml`** — copy the commented `<url>` block and point it at your new file.
6. **Commit the changes on GitHub** — Netlify redeploys automatically.

### Topics to prioritize (from your growth strategy — highest search intent first)
- Best time to visit Tanzania (month-by-month)
- Serengeti vs Ngorongoro — which to prioritize
- Kenya vs Tanzania safari, honestly compared
- Tanzania safari + Zanzibar combo planning
- What to pack for a Tanzania safari
- Tanzania visa requirements (keep this one updated — it changes)

One post per week is a realistic, sustainable cadence — matches the Month 1 calendar you already have.

---

## Part 4: What Actually Moves Ranking (ongoing checklist)

- **Consistency beats bursts.** Google and Instagram both reward accounts/sites that publish steadily over months, not ones that post 10 things in a week then go quiet.
- **Internal linking.** Every new blog post should link to at least one relevant fixed itinerary page, and the itinerary pages should occasionally reference relevant posts. This is free and it genuinely helps both users and Google understand your site's structure.
- **Real reviews matter more than almost anything else for local search.** Prioritize collecting Google reviews from every guest post-trip (the WhatsApp script from before already asks for this) — a small operator with 20 genuine 5-star reviews will regularly outrank a bigger competitor with none.
- **Keep pages fast.** Compressed images (Part 2) and avoiding heavy embeds are the main levers you control directly.
- **Update old posts, don't just add new ones.** Once a year, revisit your highest-traffic post (check this in Google Search Console) and refresh it with current prices/dates — Google favors recently-updated, accurate content over stale pages, even if the update is small.
- **Check Search Console monthly**, not obsessively — look at which queries are already bringing people to your site, and write your next post to go deeper on whatever's already working.
