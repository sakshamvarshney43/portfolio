import { projectTech } from "@/data/tech";
import type { TechItem } from "@/data/tech";

export interface Project {
  name: string;
  imgSrc: string;
  description: string;
  techStack: TechItem[];
  liveLink: string;
  githubLink: string;
  about: string;
  features: string[];
}

export const projects: Project[] = [
  {
    name: "ForkTale",
    imgSrc: "/projects/forktale.png",
    description:
      "Full-stack collaborative storytelling platform with Git-inspired branching, forking, and an AI writing assistant streamed over SSE.",
    about:
      "ForkTale models story branching the way Git models commits: an 8-model PostgreSQL schema centers on a self-referential Commit table (parent to child foreign key) forming a DAG, so any branch can be forked into an independent line without duplicating history. Forking itself is atomic cloning Story, Branch, and Commit rows through a single Prisma transaction, with a compound unique constraint preventing duplicate forks at the database level. On top of that sits a two-tier RBAC system (VIEWER/EDITOR) enforced through middleware across 40+ REST APIs, and an AI writing assistant that streams Gemini 2.5 Flash completions token-by-token over Server-Sent Events, rate-limited to protect against API cost abuse.",
    features: [
      "8-model PostgreSQL schema with a self-referential Commit table modelling a non-linear story DAG",
      "Denormalized latestCommitId on Branch and wordCount on Story to avoid expensive ORDER BY / SUM queries",
      "Atomic story forking via Prisma $transaction, with duplicate-fork prevention enforced at the DB level",
      "40+ REST APIs secured with JWT auth and two-tier RBAC (VIEWER/EDITOR) via middleware",
      "IDOR protection every mutating route validates resource ownership against URL params",
      "AI writing assistant streamed token-by-token across 5 endpoints via Gemini 2.5 Flash + SSE, rate-limited to 10 req/min",
      "N+1 query pattern eliminated in the discovery feed (O(n) → O(1)) via nested Prisma includes",
      "Code-split into 13 routes with React.lazy() + Suspense to reduce initial bundle size",
      "Two-job parallel GitHub Actions CI pipeline; deployed on Vercel (frontend), Railway (backend), and Neon (Postgres)",
    ],
    techStack: [
      projectTech.react,
      projectTech.typescript,
      projectTech.tanstackquery,
      projectTech.tailwindcss,
      projectTech.nodejs,
      projectTech.express,
      projectTech.postgresql,
      projectTech.prisma,
      projectTech.jwt,
      projectTech.gemini,
      projectTech.cloudinary,
      projectTech.githubactions,
    ],
    liveLink: "https://fork-tale.vercel.app/",
    githubLink: "https://github.com/sakshamvarshney43/ForkTale",
  },
  {
    name: "CodeEclipse",
    imgSrc: "/projects/codeeclipse.png",
    description:
      "Static analysis engine and visualizer that parses raw Java source to render class hierarchies as an interactive, explorable graph.",
    about:
      "CodeEclipse extracts class hierarchies, interface contracts, and all four OOP relationship types inheritance, aggregation, composition, and dependency directly from raw Java source, without compiling it. A Node.js parsing engine tracks brace depth manually to understand class boundaries, then hands the extracted graph to a React Flow + dagre frontend for layout. The result is an interactive force-directed graph with zoom, pan, a minimap, and per-node inspection, backed by file upload, smart class search, and error reporting, plus PNG/PDF export for sharing diagrams.",
    features: [
      "Static analysis engine parsing raw Java source (no compilation step) via a manual brace-depth counter",
      "Extracts inheritance, aggregation, composition, and dependency relationships between classes",
      "Interactive force-directed graph with zoom, pan, minimap, and per-node inspection (React Flow + dagre)",
      "File upload with smart class search and structured error/diagnostics reporting",
      "PNG/PDF diagram export for sharing class hierarchies outside the app",
      "MongoDB persistence for parsed project history across sessions",
    ],
    techStack: [
      projectTech.react,
      projectTech.javascript,
      projectTech.nodejs,
      projectTech.express,
      projectTech.mongodb,
    ],
    liveLink: "https://code-eclipse-omega.vercel.app/",
    githubLink: "https://github.com/sakshamvarshney43/Code-Eclipse",
  },
  {
    name: "IngrediChef",
    imgSrc: "/projects/ingredichef.png",
    description:
      "AI-powered recipe recommendation platform that matches ingredients to recipes using TF-IDF and KNN, served through a FastAPI microservice.",
    about:
      "IngrediChef trains a TF-IDF + KNN model over 6,000+ recipes to recommend dishes based on ingredient similarity, filtered by cuisine, meal type, dietary restrictions, and cook time. Recommendations are served through a dedicated FastAPI microservice so the recommendation logic stays decoupled from the main app. On the product side, it includes pantry management with missing-ingredient detection, auto-generated grocery lists, and an ingredient autosuggestion pipeline that updates in real time as users contribute new recipes.",
    features: [
      "TF-IDF + KNN model trained on 6,000+ recipes for personalized, ingredient-similarity-based suggestions",
      "Filtering by cuisine, meal type, dietary restrictions, and cook time",
      "Predictions served via a dedicated FastAPI microservice, decoupled from the main app",
      "Pantry management with missing-ingredient detection and auto-generated grocery lists",
      "Ingredient autosuggestion pipeline that updates in real time from user-contributed recipes",
    ],
    techStack: [
      projectTech.react,
      projectTech.nodejs,
      projectTech.python,
      projectTech.fastapi,
      projectTech.mongodb,
      projectTech.scikitlearn,
    ],
    liveLink: "https://github.com/sakshamvarshney43/IngrediChef",
    githubLink: "https://github.com/sakshamvarshney43/IngrediChef",
  },
];

// End of projects data
