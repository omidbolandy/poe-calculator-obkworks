# Self-Hosted Fonts

To keep the strict Content Security Policy (zero external CDN requests) and avoid URL-encoding issues with square brackets, rename the **Vazirmatn variable font** file and place it here as:

- `Vazirmatn.woff2`

Download source: official Vazirmatn release repository (`rastikerdar/vazirmatn`, file `fonts/webfonts/Vazirmatn[wght].woff2`, renamed to `Vazirmatn.woff2`).

Once placed here, `src/assets/main.css` loads it automatically via `@font-face`.
