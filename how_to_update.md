# How to Update Your Website After Deployment

## Yes! You Can Easily Update Your Website

Once your website is deployed, you can update it in several ways depending on your hosting method:

---

## If You Used Netlify (Recommended):

### Option 1: Drag & Drop (Easiest)
1. Log into [netlify.com](https://netlify.com)
2. Go to your site dashboard
3. Click "Deploys" tab
4. Drag your updated website folder onto the page
5. Changes go live instantly!

### Option 2: Netlify Desktop App
- Download Netlify Desktop app
- Connect your website folder
- Make changes locally, click "Publish" when ready

### Option 3: Git Integration (For Advanced Users)
- Connect a GitHub repository
- Push changes to GitHub
- Netlify automatically deploys updates

---

## If You Used GoDaddy Hosting:

### Update via File Manager:
1. Log into GoDaddy account
2. Go to "My Products" → Hosting → "File Manager"
3. Navigate to `public_html` folder
4. Delete old files or upload new versions
5. Changes appear immediately

### Update via FTP:
1. Use FileZilla or similar FTP client
2. Connect to your hosting
3. Upload updated files to `public_html`
4. Replace existing files when prompted

---

## Common Updates You'll Want to Make:

### 1. Change Colors
- **File to edit:** `styles.css`
- **Look for:** Color variables at the top (lines starting with `--primary-color`, etc.)
- **Example:**
  ```css
  :root {
    --primary-color: #2563eb;  /* Change this blue to any color you want */
    --secondary-color: #10b981; /* Change this green */
  }
  ```

### 2. Add/Change Logo
- **Files to edit:** `index.html`, `services.html`, `support.html`
- **Find:** `<div class="logo-container">`
- **Replace with:**
  ```html
  <img src="your-logo.png" alt="SK IT Services logo" class="logo-image">
  ```
- **Upload logo file:** Place your logo image in the same folder as your HTML files

### 3. Update Text Content
- **Files to edit:** Any `.html` file
- **Just edit the text** between HTML tags
- **Example:** Change "Professional PC & Laptop Support" to whatever you want

### 4. Change Contact Information
- **Files to edit:** All HTML files (header, footer, support page)
- **Find and replace:** Phone numbers, emails, names
- **Use Find & Replace:** In your code editor, use Ctrl+H (or Cmd+H on Mac)

### 5. Update Colors Quickly
Edit these lines in `styles.css` (around line 6-15):

```css
:root {
    --primary-color: #YOUR_COLOR_HERE;      /* Main buttons, links */
    --primary-dark: #YOUR_DARK_COLOR;       /* Button hover */
    --secondary-color: #YOUR_ACCENT_COLOR;  /* WhatsApp button, accents */
    --text-dark: #YOUR_TEXT_COLOR;          /* Headings */
    --text-light: #YOUR_LIGHT_TEXT;         /* Body text */
}
```

---

## Tips:

1. **Test Locally First:**
   - Open `index.html` in your browser
   - Make changes, refresh page to see results
   - When happy, upload to hosting

2. **Keep a Backup:**
   - Copy your website folder before making changes
   - Or use version control (Git)

3. **Use a Code Editor:**
   - VS Code (free): https://code.visualstudio.com
   - Notepad++ (Windows): https://notepad-plus-plus.org
   - Sublime Text: https://www.sublimetext.com

4. **Image Optimization:**
   - Keep logo/images under 500KB
   - Use PNG for logos, JPG for photos
   - Optimize at: https://tinypng.com

---

## Quick Reference:

| What to Change | File to Edit | Where |
|---------------|--------------|-------|
| Colors | `styles.css` | Top of file (`:root` section) |
| Logo | All `.html` files | Header section |
| Text Content | All `.html` files | Between HTML tags |
| Phone Numbers | All `.html` files | Search for "tel:" |
| Email Addresses | All `.html` files | Search for "mailto:" |
| Button Styles | `styles.css` | `.btn` classes |

---

## Need Help?

- **Netlify Support:** https://docs.netlify.com
- **GoDaddy Support:** Available 24/7 via chat
- **HTML/CSS Tutorials:** https://www.w3schools.com

**Remember:** Always test changes locally before uploading to your live site!


