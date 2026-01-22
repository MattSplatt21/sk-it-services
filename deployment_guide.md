# How to Link Your Website to GoDaddy Domain

There are several ways to connect your website to your GoDaddy domain (sk-itservices.co.za). Here are the most common options:

## Option 1: GoDaddy Web Hosting (Recommended for Beginners)

### Step 1: Purchase GoDaddy Web Hosting
1. Log into your GoDaddy account
2. Go to "My Products" → Find your domain (sk-itservices.co.za)
3. Click "Add" → Select "Web Hosting" or "WordPress Hosting"
4. Choose a hosting plan and complete purchase

### Step 2: Upload Your Website Files
You can upload files in two ways:

#### Method A: Using GoDaddy File Manager
1. Log into your GoDaddy account
2. Go to "My Products" → Click "Manage" on your hosting plan
3. Click "Files" → "File Manager"
4. Navigate to the `public_html` folder (or `www` folder)
5. Upload all your files:
   - index.html
   - services.html
   - support.html
   - styles.css
   - script.js

#### Method B: Using FTP (FileZilla or similar)
1. Get your FTP credentials from GoDaddy:
   - Go to "My Products" → Hosting → "cPanel Admin"
   - Find FTP account details
2. Download an FTP client (FileZilla, Cyberduck, or WinSCP)
3. Connect using:
   - Host: ftp.yourdomain.co.za (or provided FTP server)
   - Username: (from GoDaddy)
   - Password: (from GoDaddy)
   - Port: 21
4. Navigate to `public_html` folder
5. Upload all your files

### Step 3: Configure Domain DNS
1. Go to "My Products" → Domain → "DNS" or "Manage DNS"
2. Make sure your A record points to your hosting IP:
   - Type: A
   - Name: @ (or blank)
   - Value: (IP address provided by GoDaddy hosting)
   - TTL: 600
3. Add CNAME record for www:
   - Type: CNAME
   - Name: www
   - Value: @ (or your domain name)
   - TTL: 600

---

## Option 2: Free Static Hosting + GoDaddy Domain (Recommended for Cost Savings)

These services host your website for FREE and you just point your domain to them.

### Option A: Netlify (Easiest)

1. **Sign up at [netlify.com](https://netlify.com)** (free account)

2. **Deploy your site:**
   - Drag and drop your website folder onto Netlify dashboard, OR
   - Use Netlify CLI: `netlify deploy`

3. **Configure Custom Domain:**
   - In Netlify dashboard → Site settings → Domain management
   - Click "Add custom domain"
   - Enter: `sk-itservices.co.za`

4. **Update DNS on GoDaddy:**
   - Go to GoDaddy DNS settings
   - Delete existing A records for @ and www
   - Add these records:
     ```
     Type: A
     Name: @
     Value: 75.2.60.5 (Netlify's IP - verify on Netlify)
     
     Type: CNAME
     Name: www
     Value: your-site-name.netlify.app
     ```
   - OR better: Use Netlify's nameservers (easier)

### Option B: GitHub Pages (If you use GitHub)

1. **Create GitHub Repository:**
   - Create account at [github.com](https://github.com)
   - Create new repository
   - Upload all your website files

2. **Enable GitHub Pages:**
   - Go to repository → Settings → Pages
   - Select branch (main/master) → Save

3. **Add Custom Domain:**
   - In Pages settings, add `sk-itservices.co.za`
   - Create `CNAME` file in repository with domain name

4. **Update DNS:**
   - Go to GoDaddy DNS settings
   - Add CNAME:
     ```
     Type: CNAME
     Name: @
     Value: your-username.github.io
     ```
   - Add another CNAME for www:
     ```
     Type: CNAME
     Name: www
     Value: your-username.github.io
     ```

### Option C: Vercel (Great Performance)

1. **Sign up at [vercel.com](https://vercel.com)**
2. **Import your project** (drag & drop folder)
3. **Add custom domain:** Settings → Domains → Add `sk-itservices.co.za`
4. **Update DNS on GoDaddy:**
   - Add A record pointing to Vercel's IPs (shown in Vercel dashboard)
   - Or use CNAME as instructed by Vercel

---

## Option 3: Use GoDaddy Website Builder (Not Recommended - Rebuilding Required)

This would require rebuilding your site in GoDaddy's builder.

---

## Recommended Steps for Your Situation:

### Best Choice: **Netlify** (Free + Easy)

1. **Create Netlify account** (free)
2. **Upload your website folder:**
   - Go to [app.netlify.com](https://app.netlify.com)
   - Drag your entire website folder to deploy
3. **Add custom domain:**
   - Site settings → Domain management → Add `sk-itservices.co.za`
4. **Update GoDaddy DNS:**
   - In GoDaddy, go to DNS management for sk-itservices.co.za
   - Change nameservers to Netlify's (provided in Netlify dashboard)
   - OR update A/CNAME records as instructed by Netlify

---

## Important Notes:

### DNS Propagation
- DNS changes can take **24-48 hours** to propagate worldwide
- Use [whatsmydns.net](https://www.whatsmydns.net) to check DNS propagation

### SSL Certificate
- Netlify, Vercel, and GitHub Pages provide **FREE SSL certificates** (HTTPS)
- GoDaddy hosting usually includes SSL with hosting plan

### File Paths
- Make sure all file paths in your HTML are correct
- Use relative paths like `/services.html` (with leading slash) or `services.html`
- Your current paths should work fine!

### Testing
- After deployment, test all pages:
  - Homepage: `https://sk-itservices.co.za`
  - Services: `https://sk-itservices.co.za/services.html`
  - Support: `https://sk-itservices.co.za/support.html`

---

## Quick Checklist:

- [ ] Choose hosting method (Netlify recommended)
- [ ] Upload website files
- [ ] Configure custom domain
- [ ] Update DNS settings on GoDaddy
- [ ] Wait for DNS propagation (24-48 hours)
- [ ] Test website is accessible
- [ ] Verify SSL certificate is active (HTTPS)

---

## Need Help?

If you get stuck:
- Netlify has excellent documentation: [docs.netlify.com](https://docs.netlify.com)
- GoDaddy support: Available 24/7 via chat or phone
- Check DNS propagation: [whatsmydns.net](https://www.whatsmydns.net)

---

**Recommendation:** Use **Netlify** - it's free, fast, includes SSL, and super easy to set up!


