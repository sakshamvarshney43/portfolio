export interface SocialLink {
  name: string;
  icon: string;
  darkIcon?: string;
  href: string;
}

export const socials: SocialLink[] = [
  {
    name: "Github",
    icon: "/social/github.svg",
    darkIcon: "/social/github-dark.svg",
    href: "https://github.com/sakshamvarshney43",
  },
  {
    name: "Linkedin",
    icon: "/social/linkedin.svg",
    darkIcon: "/social/linkedin-dark.svg",
    href: "https://linkedin.com/in/saksham0043",
  },
  {
    name: "Gmail",
    icon: "/social/gmail.svg",
    href: "mailto:sakshamvarshney43@gmail.com",
  },
  {
    name: "Leetcode",
    icon: "/social/leetcode.svg",
    href: "https://leetcode.com/u/Cassie7/",
  },
  {
    name: "Codeforces",
    icon: "/social/codeforces.svg",
    href: "https://codeforces.com/profile/sakshamvarshney43",
  },
  {
    name: "CodeChef",
    icon: "/social/codechef.svg",
    href: "https://www.codechef.com/users/team_fish_34",
  },
];
