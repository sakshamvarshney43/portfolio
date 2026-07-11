export interface TechItem {
  name: string;
  icon: string;
  darkIcon?: string;
}

export const skills: TechItem[] = [
  { name: "React", icon: "/tech/react.svg" },
  { name: "TypeScript", icon: "/tech/typescript.svg" },
  { name: "Node.js", icon: "/tech/nodejs-light.svg", darkIcon: "/tech/nodejs-dark.svg" },
  { name: "PostgreSQL", icon: "/tech/postgre.svg" },
  { name: "MongoDB", icon: "/tech/mongodb.svg" },
];

export const frontendSkills: TechItem[] = [
  { name: "React", icon: "/tech/react.svg" },
  { name: "TypeScript", icon: "/tech/typescript.svg" },
  { name: "JavaScript", icon: "/tech/js.svg" },
  { name: "Tailwind CSS", icon: "/tech/tailwindcss.svg" },
  { name: "TanStack Query", icon: "/tech/tanstack-query.svg" },
  { name: "HTML5", icon: "/tech/html5.svg" },
  {
    name: "CSS",
    icon: "/tech/css3.svg",
    darkIcon: "/tech/css3-dark.svg",
  },
];

export const backendSkills: TechItem[] = [
  { name: "Node.js", icon: "/tech/nodejs-light.svg", darkIcon: "/tech/nodejs-dark.svg" },
  {
    name: "Express",
    icon: "/tech/express-light.svg",
    darkIcon: "/tech/express-dark.svg",
  },
  { name: "Java", icon: "/tech/java.svg" },
  { name: "Python", icon: "/tech/python.svg" },
  { name: "FastAPI", icon: "/tech/fastapi.svg" },
  {
    name: "Prisma",
    icon: "/tech/prisma-light.svg",
    darkIcon: "/tech/prisma-dark.svg",
  },
  { name: "PostgreSQL", icon: "/tech/postgre.svg" },
  { name: "MongoDB", icon: "/tech/mongodb.svg" },
];

export const toolsSkills: TechItem[] = [
  { name: "Git", icon: "/tech/git.svg" },
  {
    name: "GitHub",
    icon: "/social/github.svg",
    darkIcon: "/social/github-dark.svg",
  },
  { name: "GitHub Actions", icon: "/tech/githubactions.svg" },
  { name: "Vercel", icon: "/tech/vercel-light.svg", darkIcon: "/tech/vercel-dark.svg" },
  {
    name: "Railway",
    icon: "/tech/railway-light.svg",
    darkIcon: "/tech/railway-dark.svg",
  },
  { name: "Neon", icon: "/tech/neon.svg" },
  { name: "Cloudinary", icon: "/tech/cloudinary.svg" },
  { name: "Postman", icon: "/tech/postman.svg" },
];

export const skillRows: { direction: "left" | "right"; category: string; items: TechItem[] }[] = [
  {
    direction: "left",
    category: "Frontend",
    items: frontendSkills,
  },
  {
    direction: "right",
    category: "Backend",
    items: backendSkills,
  },
  {
    direction: "left",
    category: "Tools & DevOps",
    items: toolsSkills,
  },
];

export const projectTech = {
  react: { name: "React", icon: "/tech/react.svg" },
  javascript: { name: "JavaScript", icon: "/tech/js.svg" },
  typescript: { name: "TypeScript", icon: "/tech/typescript.svg" },
  tailwindcss: { name: "Tailwind CSS", icon: "/tech/tailwindcss.svg" },
  vite: { name: "Vite", icon: "/tech/vite.svg" },
  motion: { name: "Framer Motion", icon: "/tech/motion.svg" },
  tanstackquery: { name: "TanStack Query", icon: "/tech/tanstack-query.svg" },
  radixui: {
    name: "Radix UI",
    icon: "/tech/radixui.svg",
    darkIcon: "/tech/radixui-dark.svg",
  },
  shadcnui: {
    name: "shadcn/ui",
    icon: "/tech/shadcn-ui-light.svg",
    darkIcon: "/tech/shadcn-ui-dark.svg",
  },
  nodejs: {
    name: "Node.js",
    icon: "/tech/nodejs-light.svg",
    darkIcon: "/tech/nodejs-dark.svg",
  },
  express: {
    name: "Express",
    icon: "/tech/express-light.svg",
    darkIcon: "/tech/express-dark.svg",
  },
  postgresql: { name: "PostgreSQL", icon: "/tech/postgre.svg" },
  prisma: {
    name: "Prisma",
    icon: "/tech/prisma-light.svg",
    darkIcon: "/tech/prisma-dark.svg",
  },
  mongodb: { name: "MongoDB", icon: "/tech/mongodb.svg" },
  jwt: {
    name: "JWT",
    icon: "/tech/jwt-light.svg",
    darkIcon: "/tech/jwt-dark.svg",
  },
  gemini: { name: "Gemini API", icon: "/tech/gemini.svg" },
  cloudinary: { name: "Cloudinary", icon: "/tech/cloudinary.svg" },
  vercel: { name: "Vercel", icon: "/tech/vercel-light.svg", darkIcon: "/tech/vercel-dark.svg" },
  railway: {
    name: "Railway",
    icon: "/tech/railway-light.svg",
    darkIcon: "/tech/railway-dark.svg",
  },
  neon: { name: "Neon", icon: "/tech/neon.svg" },
  githubactions: { name: "GitHub Actions", icon: "/tech/githubactions.svg" },
  python: { name: "Python", icon: "/tech/python.svg" },
  fastapi: { name: "FastAPI", icon: "/tech/fastapi.svg" },
  scikitlearn: { name: "scikit-learn", icon: "/tech/scikitlearn.svg" },
} as const;
