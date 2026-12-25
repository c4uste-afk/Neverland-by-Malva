# Handmade Collector Dolls Website

A simple, custom website for a handmade doll maker. Built with HTML5, CSS3, and vanilla JavaScript. Hosted for free on GitHub Pages.

## Features

- **Home page** with intro and call-to-action buttons (including link to Etsy shop)
- **About page** about the maker
- **Gallery** to showcase dolls (images placeholder)
- **Availability** section listing available dolls
- **Contact form** (powered by Formspree - free tier)
- **Footer** with copyright and optional social links

## Setup

1. **Create a GitHub repository**
   - Go to github.com and create a new repo (e.g., `yourusername/doll-website`)
   - Push these files to the repo

2. **Enable GitHub Pages**
   - In your repo settings, go to "Pages"
   - Source: `main` branch, `/ (root)`
   - Your site will be available at `https://yourusername.github.io/doll-website/` (or `.com` if you add a custom domain)

3. **Custom domain (optional)**
   - Buy a domain from a cheap provider (e.g., Namecheap, Porkbun, or GitHub directly)
   - In GitHub repo settings, under "Custom domain", add your domain name
   - Follow DNS instructions to point to GitHub Pages

4. **Contact form**
   - Sign up at [formspree.io](https://formspree.io) (free plan is sufficient)
   - Create a new form and copy the form endpoint ID
   - Replace `your-form-id` in `index.html` with your Formspree ID

5. **Update content**
   - Replace placeholder text (`[Maker Name]`, prices, images, etc.)
   - Add actual doll images in the `images/` folder or use external URLs
   - Update the Etsy shop link

## Editing

- **HTML**: Edit `index.html` for structure and content
- **CSS**: Edit `style.css` for colors, layout, and responsive design
- **JavaScript**: Edit `script.js` for any interactive behavior
- **Images**: Add images to a local `images/` folder or reference external URLs

## Why this stack?

- **Free**: GitHub Pages + Formspree free tier
- **Custom**: Full control over design and content (not a marketplace template)
- **Editable**: Simple text/HTML/CSS files that can be edited in any code editor (VS Code, Notepad++, or even directly on GitHub)
- **Claude-friendly**: Clean, well-commented code that another AI can understand and modify
- **Lightweight**: No heavy CMS or backend dependencies

## Next steps (when you have the feature requirements)

1. I'll incorporate the specific features you describe (previews, purchase integration, availability tracking, etc.)
2. We can add a headless CMS (like [Storyblok](https://storyblok.com) free tier) if you want to easily update content later
3. For actual purchases, we can integrate [Gumroad](https://gumroad.com) or [Snipcart](https://snipcart.com) (free trials available) or keep it simple with PayPal links
4. Add SEO meta tags, social media sharing images, etc.

---

*Start by filling in the placeholders and getting the site live. Then we can iterate on the features you need!*