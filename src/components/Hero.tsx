import { BadgeCheck, BookText, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import TechIcon from "./helpers/TechIcon";
import { skills } from "@/data/tech";
import { socials } from "@/data/socials";
import SocialIcon from "./helpers/SocialIcon";
import { motion } from "framer-motion";

import { containerVariants, itemVariants } from "@/lib/motionVariants";

const Hero = () => {
  return (
    <section
      className="flex flex-col justify-center pt-28 pb-16 sm:pt-24 sm:pb-14"
      id="home"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr] md:items-center md:gap-14"
      >
        {/* Text column */}
        <div className="order-2 space-y-6 md:order-1 sm:space-y-7">
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 rounded-full border border-dashed border-border/70 bg-card px-3 py-1 text-xs font-mono uppercase tracking-widest text-muted-foreground"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Open to SDE roles
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-3">
            <h1 className="flex items-center gap-2 text-2xl font-normal tracking-tight text-foreground sm:text-3xl">
              Saksham Varshney
              <span className="text-background shrink-0">
                <BadgeCheck color="currentColor" fill="#3b82f6" size={22} />
              </span>
            </h1>
            <h2 className="max-w-full text-[1.55rem] font-normal tracking-tight leading-tight sm:text-[1.9rem] md:text-[2rem]">
              Full-Stack Developer{" "}
              <span className="text-[0.9em] font-light text-muted-foreground">
                building products powered by strong backend systems.
              </span>
            </h2>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-base font-light leading-7 text-muted-foreground sm:text-lg sm:leading-8"
          >
            B.Tech CSE student at MNNIT Allahabad passionate about building
            scalable web applications and solving complex problems. I enjoy
            designing backend systems, developing intuitive user experiences,
            and taking ideas from development to production using modern web
            technologies.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-2"
          >
            {skills.map((skill) => (
              <span
                key={skill.name}
                className="bg-card inline-flex items-center gap-1.5 rounded-md border border-dashed px-2.5 py-1 text-xs text-foreground sm:text-sm transition-colors hover:border-foreground/30"
              >
                <TechIcon item={skill} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                {skill.name}
              </span>
            ))}
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-3 pt-2 sm:gap-4"
          >
            <a href="/contact">
              <Button size="lg">
                Let's Connect
                <ChevronRight strokeWidth={2.25} />
              </Button>
            </a>
            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              target="_blank"
              rel="noreferrer"
            >
              <Button
                variant="outline"
                size="lg"
                className="bg-card text-foreground border-dashed cursor-pointer"
              >
                Resume
                <BookText />
              </Button>
            </a>

            <div className="flex items-center gap-2.5 pl-1 sm:gap-3">
              {socials.map(({ name, icon, darkIcon, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="border-0 hover:opacity-80 transition-opacity"
                >
                  <SocialIcon
                    icon={icon}
                    darkIcon={darkIcon}
                    alt={name}
                    className="h-5 w-5 rounded p-0.5 sm:h-6 sm:w-6"
                  />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Photo column */}
        <motion.div
          variants={itemVariants}
          className="order-1 flex justify-center md:order-2 md:justify-end"
        >
          <img
            src={`${import.meta.env.BASE_URL}assets/profile.jpg`}
            alt="profile"
            decoding="async"
            className="block h-44 w-44 rounded-full border-2 border-border object-cover object-center p-1 shadow-sm sm:h-56 sm:w-56"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
