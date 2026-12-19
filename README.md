Welcome to the repository for my personal portfolio website. This project showcases my web development work, projects, certifications, education, and contact information, along with a local browser-based admin editor for updating content easily.

## Project Structure

```text
portfolio/
├── index.html          # Home page
├── about.html          # About, education, experience, skills, affiliations & languages
├── projects.html       # Project showcase with category filters
├── cert.html           # Certifications & badges
├── contact.html        # Contact details & CV download
├── admin.html          # Local portfolio content editor & JSON/SQL exporter
├── style.css           # Shared styling and layout
├── content.js          # Site content configuration
├── render.js           # Dynamic page renderer
├── script.js           # Navigation, animations & UI interactions
├── images/             # Profile photo, project covers & certificate images
├── pdf/                # CV PDF (Acuyan_CV.pdf)
└── sql/                # Optional SQL backup export (portfolio.sql)
```

## Privacy Notice & Data Protection

This website is intended solely as a **personal portfolio** to present my work, skills, and credentials.

### 1. Personal Data & No Server-Side Tracking
* This is a static front-end site. It does **not** use server-side databases, third-party advertising trackers, or analytics scripts to collect visitor data.
* Any edits made inside `admin.html` are stored locally in your own browser using `localStorage` until you manually export `content.js` or `portfolio.sql`.

### 2. Data Privacy Act Compliance (Philippines — RA 10173)
In accordance with the **Data Privacy Act of 2012 (Republic Act No. 10173)** and general data privacy principles:
* Information displayed on this portfolio (name, bio, education, projects, certifications, and contact links) is intentionally published by the owner for professional and academic networking purposes.
* Please do **not** use, scrape, redistribute, or process any personal contact information found in this repository for spam, unsolicited marketing, phishing, or unauthorized purposes.
* If you contact me through the email or links listed on the site, your message and personal details will be used solely to respond to your inquiry and will not be shared with third parties.

### 3. Admin & Security Note
* `admin.html` is included as a local content-editing utility and is marked `noindex` for search engines.
* Do **not** commit sensitive credentials, `.env` files, private API keys, or personal identification documents to a public GitHub repository.

## Contact

For inquiries, collaborations, or privacy-related concerns (including requests to remove or update referenced information), please reach out via the contact links on the live portfolio site.

---

© 2026 Prince Philip Acuyan. All rights reserved.
