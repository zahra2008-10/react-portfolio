# Zahra React Portfolio

## Run the project
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. In the terminal run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite.

## Add your original images
Your uploaded HTML/CSS references an `imgs` folder, but the image files themselves were not included with the code uploads. Copy your original image files into `public/images/` and use these filenames (or update `src/data.js` / the image paths):
- `girl.jpg` — profile/hero image
- `bootcamp-2.png` — Creative Landing Page
- `portfolio-project.png` — Personal Portfolio screenshot
- `netlinks.png` — Netlinks screenshot
- `business.png` — Business Website screenshot
- `new-project.png` — Business Insights screenshot
- `managment.png` — Product Management screenshot
- `grading-system.png` — Student Grading System screenshot

If an image is missing, the page displays a designed gradient placeholder instead of a broken-image icon.

## Notes
- Built with React + Vite, `motion` and `lucide-react`.
- The contact form opens the visitor's default email app using a prefilled `mailto:` message. It does not send email directly. For direct submissions, connect a form backend/service.
- Check every project URL before publishing. The original source contained a malformed URL for Business Insights; it has been cleaned up to a single `https://` URL but should still be verified.
- Update social links in `src/components/Hero.jsx` with your own profile URLs.
