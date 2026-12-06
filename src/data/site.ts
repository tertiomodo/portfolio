export const site = {
  name: "Aleksandr Muchin",
  role: "Senior Frontend Engineer",
  description:
    "Senior Frontend Developer with 5 years of experience: high-performance landing pages, React, Astro, TypeScript, accessibility and Core Web Vitals. Blog about frontend and machine learning.",
  email: "itertiomodo@gmail.com",
  cv: "/Aleksandr-Muchin-Frontend.pdf",
  trespiral: "https://trespiral.com",
};

export type SocialIcon = "github" | "linkedin" | "telegram" | "email";

export const socials: { label: string; href: string; icon: SocialIcon }[] = [
  { label: "GitHub", href: "https://github.com/tertiomodo", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tertiomodo", icon: "linkedin" },
  { label: "Telegram", href: "https://t.me/tertiomodo", icon: "telegram" },
  { label: "Email", href: `mailto:${site.email}`, icon: "email" },
];
