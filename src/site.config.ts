// Everything personal that appears in more than one place lives here.
// Change a value once, and the whole site follows.

export const site = {
  name: 'Sehmuel Wagner',
  // Shown in the browser tab and in link previews (LinkedIn, Slack, …).
  title: 'Sehmuel Wagner · Evaluating driving AI in closed loop',
  description:
    'M.Sc. Computer Science student at TUM. I build closed-loop evaluations for vision-language-action models in autonomous driving.',

  // The address visitors can write to. It is assembled in the browser,
  // so simple spam bots that scrape the HTML do not find it.
  email: { user: 'sehmuel.wagner', domain: 'tum.de' },

  // Leave a value empty ('') to hide that link everywhere.
  links: {
    github: 'https://github.com/sachmii',
    linkedin: 'https://www.linkedin.com/in/semi-w-148408402',
    scholar: '', // add once you have a Google Scholar profile
  },

  // Put your CV at public/cv.pdf. The link appears automatically once the file exists.
  // Use a web version WITHOUT phone number and home address.
  cvFile: 'cv.pdf',

  // Optional portrait, e.g. 'portrait.jpg' in public/. Empty = no photo.
  photo: '',
} as const;
