VIDYORA STATIC STORE - ANDROID QUICK START
==========================================

WHAT THIS IS
- A responsive static storefront with English/Telugu text toggle.
- Search and category filters.
- Sample e-book cards and prices.
- Buy buttons open WhatsApp with a pre-filled order message.
- No database, admin panel, automatic payment verification or protected PDF delivery.
- Sample products are placeholders. Replace them with books you actually own and have reviewed.

STEP 1: SET UP YOUR CONTACT NUMBER
1. Extract this ZIP using Files by Google or another archive app.
2. Open config.js in a text editor (for example, a code editor app).
3. Find: whatsappNumber: "91XXXXXXXXXX"
4. Replace it with your WhatsApp number including India country code, e.g. "919876543210".
5. Do not add +, spaces or hyphens.
6. Change contactMessage if desired.

STEP 2: EDIT THE BOOK CATALOG
1. In config.js, edit the sample books in the books array.
2. Update title, teTitle, category, teCategory, description, teDescription, price, cover and color.
3. Use these category names consistently:
   - Ayurveda & BAMS
   - Competitive Exams
   - Self Development
   - Language Learning
4. To add a new book, copy one complete { ... } object and add a comma between objects.
5. Never put a paid PDF inside this public website folder or public GitHub repository.
6. Use only original content or material you have permission to sell. Verify medical/educational content before sale.

STEP 3: PUBLISH FREE WITH NETLIFY (EASIEST FROM ANDROID)
1. Open Chrome and visit https://app.netlify.com/drop
2. Create/sign in to a Netlify account if prompted.
3. Upload the extracted vidyora-static folder (not just the ZIP) using the upload/drop area.
   - On Android, if folder upload is awkward, first upload the ZIP only if the page accepts it; otherwise use GitHub Pages below.
   - Keep index.html, styles.css, config.js and app.js together in the same folder.
4. Netlify will publish the site and show a URL ending in netlify.app.
5. Open the URL on your phone and test all buttons.
6. In Netlify site settings, you may be able to change the generated site name to a free available name such as vidyora-library.netlify.app. Availability is not guaranteed.
7. Save the URL. This is your initial free website address.

ALTERNATIVE: GITHUB PAGES
1. Visit https://github.com and create a free account/sign in.
2. Create a PUBLIC repository named vidyora-store.
3. Open the repository, choose Add file > Upload files.
4. Upload the contents of this folder (index.html, styles.css, config.js, app.js), not the parent folder.
5. Commit the changes.
6. Open Settings > Pages.
7. Under Build and deployment choose Deploy from a branch.
8. Select branch main and folder /(root), then Save.
9. Your site will appear at https://YOUR-GITHUB-USERNAME.github.io/vidyora-store/ after deployment.
10. GitHub Pages public repositories are public. Never upload customer information, API keys, passwords, UPI screenshots, or paid PDFs.

STEP 4: HOW TO PROCESS ORDERS MANUALLY
1. Customer taps Buy on WhatsApp.
2. Reply with the exact book title, price, edition/file details, delivery method and refund policy.
3. Share your chosen payment method privately.
4. Verify payment inside your own UPI/bank app. Do not trust a screenshot alone.
5. Never ask for or share UPI PIN, OTP, card PIN or password.
6. After confirmed payment, send the PDF directly to the buyer via WhatsApp or email.
7. Keep an order log in a private spreadsheet: order number, date, book, amount, payment reference, delivery status. Do not publish it.
8. Send only the purchased book. Do not share a public permanent link to paid PDFs.

STEP 5: BEFORE SHARING THE SITE
- Replace every sample book and price.
- Test WhatsApp order links from another phone/account.
- Check English and Telugu toggle.
- Test the site on mobile data and Wi-Fi.
- Add your real contact/support details.
- Add Privacy Policy, Terms, Refund/Delivery Policy and About pages before taking public orders.
- Clearly state whether the e-book is PDF, its language, page count, edition/date, and what it covers.
- Do not claim a book is medically validated unless it has been properly reviewed.
- Follow applicable Indian tax, consumer and payment rules; seek professional advice on GST/invoicing where needed.

IMPORTANT
A static site is not a secure digital-download platform. Do not store paid e-books in the website folder, GitHub repository, or any public URL. Manual delivery is intentional for this first version.
