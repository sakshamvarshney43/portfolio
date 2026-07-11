import { useState } from "react";
import SkillRow from "./helpers/SkillRow";
import { skillRows } from "@/data/tech";
import { motion, AnimatePresence } from "framer-motion";

const SkillSection = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="skills" className="w-full space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-2xl font-light tracking-tight sm:text-3xl">
          Technologies
        </p>

        <div className="flex gap-1 rounded-full border border-dashed border-border/70 bg-card p-1">
          {skillRows.map((row, i) => (
            <button
              key={row.category}
              onClick={() => setActive(i)}
              className={`rounded-full px-3.5 py-1.5 text-sm font-light transition-colors sm:px-4 ${
                active === i
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {row.category}
            </button>
          ))}
        </div>
      </div>

      <div className="relative min-h-[92px] overflow-hidden rounded-xl border border-dashed border-border/80 bg-card py-6">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-14 z-10 bg-linear-to-r from-card to-transparent sm:w-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-14 z-10 bg-linear-to-l from-card to-transparent sm:w-20" />
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <SkillRow
              skills={skillRows[active].items}
              direction={skillRows[active].direction}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default SkillSection;
