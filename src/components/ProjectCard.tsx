import { LuGithub } from "react-icons/lu";
import { BiLink } from "react-icons/bi";
import TechIcon from "./helpers/TechIcon";
import type { Project } from "@/data/projects";
import { Link } from "react-router-dom";

const ProjectCard = ({
  name,
  imgSrc,
  description,
  techStack,
  liveLink,
  githubLink,
  featured = false,
}: Project & { featured?: boolean }) => {
  return (
    <div
      className={`flex bg-card border border-dashed border-border/80 rounded-xl w-full overflow-hidden ${
        featured ? "flex-col gap-0 sm:flex-row sm:gap-6" : "flex-col gap-2 p-2"
      }`}
    >
      <div
        className={`group/image overflow-hidden ${
          featured
            ? "rounded-t-xl sm:rounded-xl sm:m-2 sm:w-2/5 sm:shrink-0"
            : "rounded-lg"
        }`}
      >
        <img
          src={imgSrc}
          alt={name}
          loading="lazy"
          className={`border border-border/80 w-full object-cover transition-all duration-500 ease-out group-hover/image:blur-xs ${
            featured ? "h-full rounded-t-xl sm:rounded-xl" : "rounded-lg"
          }`}
        />
      </div>

      <div
        className={`flex flex-1 flex-col ${featured ? "p-5 sm:p-4 sm:pl-0" : ""}`}
      >
        <div className={featured ? "" : "px-2 mt-4"}>
          {featured && (
            <span className="mb-2 inline-block rounded-full border border-dashed border-border/70 bg-background px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
              Flagship Project
            </span>
          )}
          <div
            className={
              featured
                ? "text-2xl font-light tracking-tight sm:text-[1.7rem]"
                : "text-xl font-light tracking-tight"
            }
          >
            {name}
          </div>
          <p
            className={`mt-1 text-sm text-muted-foreground ${
              featured ? "sm:text-base" : "line-clamp-2"
            }`}
          >
            {description}
          </p>
        </div>

        <div
          className={`flex flex-wrap items-center gap-4 ${featured ? "mt-4" : "px-2 mt-4"}`}
        >
          {techStack.map((tech) => (
            <TechIcon key={tech.name} item={tech} className="w-5 h-5" />
          ))}
        </div>

        <div className={`flex-1 ${featured ? "min-h-4" : ""}`} />

        <div
          className={`w-full h-px bg-border ${featured ? "mt-5 mb-3" : "mt-2 mb-1"}`}
        />

        <div
          className={`flex items-center justify-between ${featured ? "" : "mt-1 px-2 pb-2"}`}
        >
          <div className="flex items-center gap-3">
            <a href={liveLink} target="_blank" rel="noreferrer">
              <BiLink className="w-4 h-4 text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
            </a>
            <a href={githubLink} target="_blank" rel="noreferrer">
              <LuGithub className="w-4 h-4 text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
            </a>
          </div>
          <p className="text-xs font-mono text-muted-foreground hover:text-foreground cursor-pointer transition-colors uppercase tracking-widest">
            <Link to={`/projects/${name.toLowerCase().replace(/\s+/g, "-")}`}>
              Details →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
