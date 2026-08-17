# Nitheeshwaran B — Professional Portfolio

A premium Portfoliolite-themed personal portfolio website built with HTML5, CSS3, and vanilla JavaScript.

## Quick Start

1. Open `index.html` in your browser
2. Or serve it locally with any static server:
   ```bash
   npx -y serve .
   ```

## Setup Instructions

### Profile Photo
Place your professional photograph at:
```
assets/profile.jpg
```
The image should be a high-quality portrait photo (recommended 600×800px or similar 3:4 aspect ratio).

### Resume
Place your resume PDF at:
```
assets/resume.pdf
```
The "Download Resume" buttons throughout the site link to this file.

### Certificates
Place your certificate PDFs in the `assets/certificates/` directory:
```
assets/certificates/
├── ccna.pdf
├── cryptography.pdf
├── python-essentials-1.pdf
├── python-essentials-2.pdf
├── ai-customer-reviews.pdf
├── data-science.pdf
├── modern-ai.pdf
├── quantum-algorithms.pdf
├── dbms.pdf
├── sql-data-science.pdf
├── cloud-computing.pdf
├── iot.pdf
└── software-design.pdf
```

### LinkedIn & GitHub URLs
Search for `#linkedin` and `#github` in `index.html` and replace them with your actual profile URLs.

## File Structure

```
portfolio/
├── index.html          # Complete single-page portfolio
├── style.css           # Design system + all styles
├── script.js           # All interactivity
├── README.md           # This file
└── assets/
    ├── profile.jpg     # Your profile photo
    ├── resume.pdf      # Your resume
    └── certificates/   # Certificate PDFs
```

## Features

- **Dark professional theme** with cyan/blue accents
- **Responsive design** — works on desktop, tablet, and mobile
- **Interactive terminal** — type commands to explore the portfolio
- **Certification filters** — filter by category
- **Project modal** — detailed CyberQuest project view
- **Contact form** — with client-side validation
- **Scroll animations** — subtle reveal effects
- **Custom cursor** — minimal dot+ring (desktop only)
- **Accessibility** — semantic HTML, ARIA labels, keyboard navigation, reduced-motion support

## Technologies

- HTML5 (semantic)
- CSS3 (custom properties, grid, flexbox, animations)
- JavaScript ES6+ (vanilla, no frameworks)
- Google Fonts: Space Grotesk, Inter, JetBrains Mono

## Browser Support

Modern browsers (Chrome, Firefox, Safari, Edge). No IE11 support.

## License

© 2026 Nitheeshwaran B. All rights reserved.
