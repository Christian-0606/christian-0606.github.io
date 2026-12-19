// Personal info and page copy for the whole site (SPEC.md §4 and §7.4).
// Everything except the name and the fixed button labels is a placeholder until Christian supplies it.
// Change words here; components never need to be touched.

export interface Social {
  label: string;
  url: string;
}

export interface TimelineItem {
  when: string;
  title: string;
  note: string;
}

export interface Site {
  name: string;
  tagline: string;
  intro: string;
  email: string;
  socials: Social[];
  currently: { building: string; learning: string; into: string };
  quickFacts: string[];
  skills: Record<string, string[]>;
  timeline: TimelineItem[];
  resume: boolean;
  contact: {
    heading: string;
    invitation: string;
    mailtoLabel: string;
    copyLabel: string;
    copiedMessage: string;
    emailLabel: string;
    socialsHeading: string;
    replyNote: string;
  };
  projectsPage: { heading: string; intro: string; emptyMessage: string; githubLabel: string; githubUrl: string };
  home: {
    featuredHeading: string;
    seeAllProjects: string;
    ctaProjects: string;
    ctaContact: string;
    currentlyHeading: string;
    contactBand: { heading: string; text: string; button: string };
  };
  about: {
    heading: string;
    /** Headshot. Leave null to show the playful CSS frame instead. */
    photo: null | { src: ImageMetadata; alt: string };
    photoPlaceholder: string;
    bioHeading: string;
    bio: string[];
    quickFactsHeading: string;
    skillsHeading: string;
    timelineHeading: string;
    beyondCodeHeading: string;
    /** Paragraphs about interests and hobbies. Empty array hides the whole section. */
    beyondCode: string[];
    resumeLabel: string;
  };
}

export const site: Site = {
  name: "Christian Rivas",
  tagline: "[PLACEHOLDER: one punchy line for the hero]",
  intro: "[PLACEHOLDER: 1–2 sentences on who Christian is and what he's into]",
  email: "[PLACEHOLDER: email address]",
  socials: [
    { label: "[PLACEHOLDER: social label]", url: "[PLACEHOLDER: social URL]" },
  ],
  currently: {
    building: "[PLACEHOLDER: what Christian is building]",
    learning: "[PLACEHOLDER: what Christian is learning]",
    into: "[PLACEHOLDER: a hobby, game, album or book Christian is into]",
  },
  quickFacts: [
    "[PLACEHOLDER: quick fact 1, e.g. where Christian is based]",
    "[PLACEHOLDER: quick fact 2, e.g. what fuels him]",
    "[PLACEHOLDER: quick fact 3]",
    "[PLACEHOLDER: quick fact 4]",
  ],
  skills: {
    Languages: ["[PLACEHOLDER: language]"],
    Frameworks: ["[PLACEHOLDER: framework]"],
    Tools: ["[PLACEHOLDER: tool]"],
  },
  // Empty on purpose for now: the Timeline section is hidden when this is empty.
  timeline: [],
  // Off on purpose for now: the résumé link needs resume: true AND public/resume.pdf.
  resume: false,
  contact: {
    heading: "Contact",
    invitation: "[PLACEHOLDER: warm invitation, e.g. want to collaborate, chat, or just say hi?]",
    mailtoLabel: "Email me",
    copyLabel: "Copy email",
    copiedMessage: "Copied!",
    emailLabel: "Or write to",
    socialsHeading: "Elsewhere",
    replyNote: "[PLACEHOLDER: reply note, e.g. how fast Christian usually replies]",
  },
  projectsPage: {
    heading: "Projects",
    intro: "[PLACEHOLDER: one-line intro to the projects page]",
    emptyMessage: "[PLACEHOLDER: friendly empty-state message, e.g. nothing here yet, but good stuff is cooking]",
    githubLabel: "See my GitHub profile",
    githubUrl: "https://github.com/Christian-0606",
  },
  home: {
    featuredHeading: "Featured projects",
    seeAllProjects: "See all projects →",
    ctaProjects: "See my projects",
    ctaContact: "Say hi",
    currentlyHeading: "Currently",
    contactBand: {
      heading: "[PLACEHOLDER: contact band heading]",
      text: "[PLACEHOLDER: friendly one-liner inviting people to get in touch]",
      button: "Say hi",
    },
  },
  about: {
    heading: "About",
    photo: null,
    photoPlaceholder: "[PLACEHOLDER: headshot photo and its alt text]",
    bioHeading: "[PLACEHOLDER: bio heading]",
    bio: [
      "[PLACEHOLDER: bio paragraph 1, the origin story]",
      "[PLACEHOLDER: bio paragraph 2, what Christian does]",
      "[PLACEHOLDER: bio paragraph 3, what drives him]",
    ],
    quickFactsHeading: "Quick facts",
    skillsHeading: "Skills and tools",
    timelineHeading: "Timeline",
    beyondCodeHeading: "Beyond code",
    // Empty on purpose for now: the Beyond code section is hidden when this is empty.
    beyondCode: [],
    resumeLabel: "Download my résumé",
  },
};
