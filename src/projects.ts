import { getLanguage, t } from './i18n';
import type { Language } from './translations';

/** Text that has an English and a Finnish version. */
type LocalizedText = Record<Language, string>;

export interface Project {
  title: LocalizedText;
  description: LocalizedText;
  image: {
    /** File inside public/images/projects/. Use a 16:10 image, e.g. 1200 × 750 px. */
    file: string;
    alt: LocalizedText;
  };
  technologies: string[];
  /** Optional: leave out if the project has no live version. */
  liveUrl?: string;
  /** Optional: leave out if the code is private. */
  repoUrl?: string;
  /** Featured projects get a wider card on large screens. Use for one project at most. */
  featured?: boolean;
}

/*
 * ✏️ PLACEHOLDER PROJECTS: replace these with your own.
 * To add a project, copy one object and edit it. The layout adapts automatically.
 */
export const projects: Project[] = [
  {
    title: { en: 'Personal Expense Tracker', fi: 'Menojen seurantatyökalu' },
    description: {
      en: 'A website designed to help users manage their personal finances and better understand their spending habits. Users can record income and expenses, categorize transactions and monitor their financial balance. Through this project, I developed my skills in data handling, form validation, dynamic interface updates and local data storage.',
      fi: 'Verkkosivu, jonka tarkoituksena on helpottaa henkilökohtaisen talouden hallintaa ja omien kulutustottumusten hahmottamista. Käyttäjä voi kirjata tuloja ja menoja, luokitella tapahtumia sekä seurata taloudellista tilannettaan. Projektin aikana kehitin osaamistani tiedonkäsittelyssä, lomakkeiden validoinnissa, käyttöliittymän dynaamisessa päivittämisessä ja tiedon paikallisessa tallentamisessa.',
    },
    image: {
      file: 'expense-tracker.png',
      alt: {
        en: 'Personal expense tracker application screenshot',
        fi: 'Menojen seurantatyökalun kuvakaappaus',
      },
    },
    technologies: ['TypeScript', 'Vite', 'CSS3', 'HTML5', 'LocalStorage'],
    liveUrl: 'https://kamillaka.github.io/expense-tracker/',
    repoUrl: 'https://github.com/KamillaKa/expense-tracker',
    featured: true,
  },
  {
    title: { en: 'Productivity Timer & Task Planner', fi: 'Keskittymisajastin ja tehtävienhallinta' },
    description: {
      en: 'A productivity website designed to support time management, concentration and the organization of daily tasks. The application combines a customizable Pomodoro timer with task management, allowing users to structure their work and breaks. Through this project, I gained experience in time-based programming logic, application state management and interactive interface development.',
      fi: 'Verkkosivu, jonka tavoitteena on tukea ajanhallintaa, keskittymistä ja päivittäisten tehtävien organisointia. Sovellus yhdistää mukautettavan Pomodoro-ajastimen ja tehtävienhallinnan, joiden avulla käyttäjä voi rytmittää työskentelyään ja taukojaan. Projektin aikana sain kokemusta aikaan perustuvan ohjelmointilogiikan toteuttamisesta, sovelluksen tilanhallinnasta ja interaktiivisten käyttöliittymien kehittämisestä.',
    },
    image: {
      file: 'focus-planner.png',
      alt: {
        en: 'Focus planner application screenshot',
        fi: 'Keskittymis- ja ajanhallintasovelluksen kuvakaappaus',
      },
    },
    technologies: ['HTML5', 'CSS3', 'TypeScript', 'LocalStorage', 'Vitest'],
    liveUrl: 'https://kamillaka.github.io/focus-planner/',
    repoUrl: 'https://github.com/KamillaKa/focus-planner',
  },
  {
    title: { en: 'Personal Bookshelf', fi: 'Lukemisen seurantatyökalu' },
    description: {
      en: 'A website for organizing personal book collections and keeping track of reading progress. Users can manage their books, update reading statuses, rate completed books and filter their collection. This project helped me develop my skills in data management, search and filtering functionality, and user-centered interface design.',
      fi: 'Verkkosivu henkilökohtaisen kirjakokoelman järjestämiseen ja lukemisen edistymisen seuraamiseen. Käyttäjä voi hallita kirjakokoelmaansa, päivittää kirjojen lukutilannetta, antaa arvosanoja sekä suodattaa kokoelman sisältöä. Projektin avulla kehitin osaamistani tiedonhallinnassa, haku- ja suodatustoimintojen toteuttamisessa sekä käyttäjäkeskeisessä käyttöliittymäsuunnittelussa.',
    },
    image: {
      file: 'bookshelf-tracker.png',
      alt: {
        en: 'Bookshelf tracker application screenshot',
        fi: 'Kirjahyllyseurantasovelluksen kuvakaappaus',
      },
    },
    technologies: ['HTML5', 'CSS3', 'TypeScript', 'LocalStorage', 'Vitest'],
    liveUrl: 'https://kamillaka.github.io/bookshelf-tracker/',
    repoUrl: 'https://github.com/KamillaKa/bookshelf-tracker',
  },
];

function createProjectLink(href: string, label: string, projectTitle: string): HTMLAnchorElement {
  const link = document.createElement('a');
  link.className = 'project-link';
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';

  // Visible text stays short; screen readers also hear the project name.
  const visibleText = document.createElement('span');
  visibleText.textContent = label;
  const hiddenContext = document.createElement('span');
  hiddenContext.className = 'visually-hidden';
  hiddenContext.textContent = `: ${projectTitle}`;
  const arrow = document.createElement('span');
  arrow.className = 'project-link-arrow';
  arrow.setAttribute('aria-hidden', 'true');
  arrow.textContent = '↗';

  link.append(visibleText, hiddenContext, arrow);
  return link;
}

/** Fills the project grid using the <template id="project-card-template"> in index.html. */
export function renderProjects(container: HTMLElement): void {
  const template = document.querySelector<HTMLTemplateElement>('#project-card-template');
  if (!template) return;

  const language = getLanguage();
  const cards = projects.map((project, index) => {
    const fragment = template.content.cloneNode(true) as DocumentFragment;
    const card = fragment.querySelector<HTMLElement>('.project-card')!;
    const title = project.title[language];

    card.classList.toggle('is-featured', Boolean(project.featured));
    // Featured images are near the top of the section, so they load right away.
    const image = card.querySelector<HTMLImageElement>('.project-image')!;
    image.src = `${import.meta.env.BASE_URL}images/projects/${project.image.file}`;
    image.alt = project.image.alt[language];
    if (project.featured) image.loading = 'eager';

    card.querySelector('.project-number')!.textContent = String(index + 1).padStart(2, '0');
    card.querySelector('.project-title')!.textContent = title;
    card.querySelector('.project-description')!.textContent = project.description[language];

    const tagList = card.querySelector<HTMLUListElement>('.project-tags')!;
    tagList.setAttribute('aria-label', t('projects.technologies'));
    tagList.append(
      ...project.technologies.map((technology) => {
        const item = document.createElement('li');
        item.className = 'tag';
        item.textContent = technology;
        return item;
      }),
    );

    const links = card.querySelector<HTMLElement>('.project-links')!;
    if (project.liveUrl) links.append(createProjectLink(project.liveUrl, t('projects.live'), title));
    if (project.repoUrl) links.append(createProjectLink(project.repoUrl, t('projects.code'), title));

    return fragment;
  });

  container.replaceChildren(...cards);
}
