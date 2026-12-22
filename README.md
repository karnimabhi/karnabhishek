# Abhishek Karn – Personal Website

A responsive, static personal portfolio website suitable for GitHub Pages or Cloudflare Pages. No build tools or framework are required.

## 1. Personalize before publishing

Open `assets/profile.js` and replace the example values with your real:
- Email address
- LinkedIn profile URL
- Google Scholar profile URL
- ORCID profile URL
- ResearchGate profile URL (optional)

Remove any profile you do not use by leaving its value as an empty string.

## 2. Review your profile content

Open `index.html` and check:
- Your name and academic programme
- Research interests and selected academic/research work
- Publication titles, years, author order, journal names and DOI links

The publication titles currently included were drawn from previously discussed academic work. Verify each citation and add its DOI or journal URL before publishing. Do not publish any detail that is inaccurate or that you do not want public.

## 3. Publish with GitHub Pages

1. Sign in to GitHub and create a new **public** repository, for example `abhishek-karn.github.io` (for a user site) or another repository name.
2. Upload the contents of this folder. `index.html` must be in the repository root, not inside an extra nested folder.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then Save.
6. GitHub will show the published website URL under Settings → Pages.

For a GitHub user site, the repository name should exactly match your GitHub username followed by `.github.io`.

## 4. Connect your domain using Cloudflare DNS

If you use a custom domain:
1. In GitHub Pages settings, enter your custom domain (for example `www.example.com`) and save it.
2. In Cloudflare DNS, add the DNS records recommended by GitHub for your chosen hostname. For a `www` subdomain, GitHub commonly uses a CNAME pointing to `<your-github-username>.github.io`.
3. For an apex/root domain (`example.com`), GitHub Pages commonly uses four A records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`. Check GitHub's current documentation before changing DNS.
4. Initially set the relevant Cloudflare record to **DNS only** (grey cloud) while verifying the custom domain and HTTPS. Once GitHub Pages has issued the certificate and HTTPS works, you can decide whether to enable Cloudflare proxying.
5. In GitHub Pages settings, enable **Enforce HTTPS** when available.

Do not delete existing DNS records until you understand what services they support. If your domain currently hosts email or another website, preserve those records.

## 5. Updating the website

Edit `index.html` for text and sections, `assets/style.css` for design, and `assets/profile.js` for social links. Commit and push changes to the `main` branch; GitHub Pages will publish the update automatically.

## Notes

- This is a static website; it does not collect or store visitor data.
- The site uses Google Fonts. If you prefer no external font request, remove the Google Fonts lines from `index.html`.
- Add a real professional headshot only if you want one; the current design uses an initials monogram.
