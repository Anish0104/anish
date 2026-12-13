export type ProfileLink = {
  label: string;
  href: string;
  external: boolean;
};

export type Profile = {
  name: string;
  headline: string;
  intro: string;
  location: string;
  links: ProfileLink[];
};

export const email = "shirodkaranish3@gmail.com";

export const profile: Profile = {
  name: "Anish Shirodkar",
  headline: "Hi, I’m Anish.",
  intro:
    "MS Computer Science student at Rutgers (May 2027), focused on ML and AI engineering. I work on clinical transformers, retrieval and agent evaluation.",
  location: "Based in New Brunswick, NJ.",
  links: [
    { label: "GitHub", href: "https://github.com/Anish0104", external: true },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/anish-shirodkar/",
      external: true,
    },
    { label: "Devpost", href: "https://devpost.com/avs181", external: true },
    {
      label: "Email",
      href: `mailto:${email}`,
      external: true,
    },
  ],
};

/** If the PDF is removed from public/resume, flip `available` to false. */
export const resume = {
  available: true,
  path: "/resume/anish-shirodkar-resume.pdf",
  downloadAs: "anish-shirodkar-resume.pdf",
} as const;

export const aboutIntro =
  "I’m Anish Shirodkar, an MS Computer Science student at Rutgers (May 2027), focused on ML and AI engineering across clinical transformers, retrieval and agent evaluation.";

export const photo = {
  path: "/avatar/anish-photo.jpg",
  alt: "Anish in a black hoodie on a rooftop at night, with city lights behind him.",
  width: 800,
  height: 1000,
} as const;

export const avatar = {
  available: true,
  path: "/avatar/anish-memoji.png",
  alt: "Anish's memoji: a smiling illustrated avatar with a beard, giving a thumbs-up.",
  hasNavyBackground: false,
  width: 270,
  height: 285,
} as const;
