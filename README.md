# Dr. Abdulhafed Triesh: website (English + Arabic)

Static site (HTML/CSS/JS) for free hosting on GitHub Pages.

## Pages
- `index.html`: home page (hero, summary, video, online care, where Dr. Triesh works in person, appointment request form, FAQ)
- `cv.html`: the full CV on its own page (with a print / save as PDF button)
- A language button in the top bar switches between English and Arabic (Arabic is right-to-left). The choice is remembered.
  You can also link directly with `index.html?lang=ar` or `index.html?lang=en`.

## Put it on GitHub
1. Create a free account at github.com, then **New repository** (e.g. `drtriesh`, Public).
2. Unzip this folder. In the repository choose **Add file > Upload files** and drag in everything inside the folder
   (index.html, cv.html, css, js, assets, and the hidden `.nojekyll` file), then **Commit changes**.
   The video (assets/intro.mp4) is about 8.6 MB, under GitHub's 25 MB browser-upload limit.
3. Open **Settings > Pages**, choose branch `main` and folder `/ (root)`, then **Save**.
4. After about a minute the site is live at `https://YOUR-USERNAME.github.io/drtriesh/`.

## Editing text
- English text: `js/lang-en.js`. Arabic text: `js/lang-ar.js`. Keep both files in step when you change something.
- Shared settings (WhatsApp number, email, social links, Google Form link): `js/config.js`.

## Google Form
- The form link is `formUrl` in `js/config.js`; it appears inside the page (set `embedForm` to `false` to show a button instead).
- The form itself is in English. To show an Arabic form to Arabic visitors, create a second Google Form in Arabic and add
  `formUrlAr: "https://docs.google.com/forms/d/e/.../viewform",` to `js/config.js`.
- If the embedded form does not appear, check that the form does not require sign-in (Settings > Responses).
- To get an email for each request: in the linked Google Sheet choose **Tools > Notification rules**.
