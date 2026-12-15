// Personal info for the whole site (SPEC.md §7.4).
// Everything except the name is a placeholder until Christian supplies it.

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
}

export const site: Site = {
  name: "Christian Rivas",
  tagline: "[PLACEHOLDER: hero tagline]",
  intro: "[PLACEHOLDER: short intro / site description]",
  email: "[PLACEHOLDER: email address]",
  socials: [
    { label: "[PLACEHOLDER: social label]", url: "[PLACEHOLDER: social URL]" },
  ],
  currently: {
    building: "[PLACEHOLDER: what Christian is building]",
    learning: "[PLACEHOLDER: what Christian is learning]",
    into: "[PLACEHOLDER: what Christian is into]",
  },
  quickFacts: ["[PLACEHOLDER: quick fact]"],
  skills: {
    "[PLACEHOLDER: skill group]": ["[PLACEHOLDER: skill]"],
  },
  timeline: [
    {
      when: "[PLACEHOLDER: year]",
      title: "[PLACEHOLDER: timeline title]",
      note: "[PLACEHOLDER: timeline note]",
    },
  ],
  resume: false,
};
