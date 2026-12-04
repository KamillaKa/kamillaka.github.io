# Personal Portfolio

A personal portfolio website designed to showcase my technical skills, educational background, and web development projects.

The website was developed as part of a 15 ECTS project during my Information and Communication Technology studies at Metropolia University of Applied Sciences, specializing in Digital Media and Web Technologies.

The project focuses on frontend development, UI/UX design, accessibility, responsiveness, and creating a clear and user-friendly digital experience.

## Live Website

[View my portfolio](https://kamillaka.github.io/)

## Features

- Responsive design for mobile, tablet, and desktop devices
- Bilingual content in English and Finnish
- Dynamic language switching without page reloads
- Automatic browser language detection
- Persistent language preferences using localStorage
- Dynamically generated project cards
- Interactive design and code showcase
- Responsive navigation with active section highlighting
- Scroll-based animations and subtle transitions
- Contact form with input validation and Formspree integration
- Keyboard navigation and visible focus indicators
- Reduced motion support
- Semantic HTML and accessibility-focused design
- SEO metadata and Open Graph support
- Automated deployment to GitHub Pages

## Technologies

### Frontend

- HTML5
- CSS3
- TypeScript
- Vite

### Web APIs

- DOM API
- Web Storage API (localStorage)
- Fetch API
- Intersection Observer API

### Libraries and Services

- Fontsource
- Fraunces variable font
- Formspree

### Development and Deployment

- Node.js
- npm
- Git
- GitHub
- GitHub Actions
- GitHub Pages

## Design and User Experience

The website uses a dark visual theme with pink accents, expressive typography, and a consistent visual hierarchy.

The design emphasizes:

- Clear and intuitive navigation
- Readable typography and appropriate spacing
- Consistent visual elements
- Responsive and flexible layouts
- Accessible interactive components
- Subtle animations that support the user experience
- Easy access to projects and contact information

CSS custom properties are used to maintain consistent styling and make future visual changes easier.

## Technical Implementation

The portfolio is built with vanilla TypeScript, HTML, and CSS without a frontend framework or a premade website template.

Vite provides the development environment and production build process, while TypeScript is used to implement interactive features, manage translations, render project cards, and handle form validation.

The website is structured into separate modules to improve readability and maintainability.

The application does not require a dedicated backend or database. Contact form submissions are handled through Formspree, while language preferences are stored locally in the browser.

## Internationalization

The website supports both English and Finnish through a custom internationalization implementation.

Translations are managed centrally using TypeScript. The language can be changed without reloading the page, and the selected preference is saved using localStorage.

The document language, relevant accessibility labels, image descriptions, and form validation messages are updated according to the selected language.

## Accessibility

Accessibility has been considered throughout the design and development process.

The implementation includes:

- Semantic HTML elements
- Logical heading structure
- Keyboard-accessible navigation
- Visible keyboard focus states
- Skip-to-content navigation
- Alternative text for images
- Accessible form labels and validation messages
- Appropriate ARIA attributes
- Reduced motion support
- Responsive text and layout

These features are intended to improve usability for visitors with different needs, devices, and browsing preferences.

## Project Structure

```text
kamillaka.github.io/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   ├── images/
│   ├── favicon.svg
│   └── og-image.png
├── src/
│   ├── main.ts
│   ├── style.css
│   ├── translations.ts
│   ├── i18n.ts
│   ├── projects.ts
│   └── contact-form.ts
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 22.12 or newer within a supported release
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/KamillaKa/kamillaka.github.io.git
cd kamillaka.github.io
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### Production Build

Run TypeScript type checking and create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Content Management

The website is designed to be easily updated and extended.

| Content | Location |
|---------|----------|
| Page structure | `index.html` |
| Colors, typography, and layouts | `src/style.css` |
| English and Finnish translations | `src/translations.ts` |
| Language switching | `src/i18n.ts` |
| Project information | `src/projects.ts` |
| Contact form functionality | `src/contact-form.ts` |
| Images and screenshots | `public/images/` |
| Interactive functionality | `src/main.ts` |

New projects can be added by updating the project data in `src/projects.ts` and adding the corresponding screenshots to the public images directory.

## Deployment

The website is hosted on GitHub Pages.

GitHub Actions automatically installs dependencies, builds the project, and deploys the generated production files whenever changes are pushed to the main branch.

The production build is generated in the `dist/` directory.

## Learning Outcomes

Throughout this project, I developed my understanding of:

- Planning and structuring a complete website
- Frontend development with TypeScript
- Responsive web design
- UI/UX design and visual consistency
- Web accessibility
- Internationalization
- Browser APIs and local storage
- Form validation and external service integration
- Version control and project documentation
- Automated deployment and static web hosting

The project also provided experience in developing a website from initial planning and design to implementation, testing, and publication.

## Future Development

The portfolio is intended to evolve alongside my professional and technical skills.

Potential future improvements include:

- Adding new projects and detailed project case studies
- Expanding existing project descriptions
- Further accessibility and usability improvements
- Additional performance optimization
- Expanding automated testing
- Refining the visual design and interactive features

## Author

**Kamilla Karenius**

Information and Communication Technology  
Digital Media and Web Technologies  
Metropolia University of Applied Sciences

- [Portfolio](https://kamillaka.github.io/)
- [GitHub](https://github.com/KamillaKa)
- [LinkedIn](https://www.linkedin.com/in/kamilla-karenius/)