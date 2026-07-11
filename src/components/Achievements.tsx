import { Trophy, Sparkles, Users, Target } from "lucide-react";

const stats = [
  {
    icon: Sparkles,
    value: "1 of 5,000",
    label: "Reliance Foundation Scholar",
    sub: "selected from 1,00,000+ applicants",
  },
  {
    icon: Target,
    value: "1600+",
    label: "Problems Solved",
    sub: "across LeetCode, Codeforces, CodeChef",
  },
  {
    icon: Trophy,
    value: "Knight · Specialist · 3★",
    label: "Coding Ratings",
    sub: "LeetCode 2015 · Codeforces 1414 · CodeChef 1662",
  },
  {
    icon: Users,
    value: "Rank 539",
    label: "Nextwave CPL",
    sub: "college rank 28 among 1.9k+ participants",
  },
];

const Achievements = () => {
  return (
    <section id="achievements" className="w-full space-y-6">
      <div className="flex items-center gap-3">
        <p className="text-2xl font-light tracking-tight sm:text-3xl">
          Achievements
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        {stats.map(({ icon: Icon, value, label, sub }) => (
          <div
            key={label}
            className="flex items-start gap-4 rounded-xl border border-dashed border-border/80 bg-card p-4 transition-colors hover:border-foreground/30 sm:p-5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-dashed border-border/70 bg-background">
              <Icon size={18} className="text-muted-foreground" />
            </div>
            <div className="min-w-0">
              <p className="text-lg font-normal tracking-tight text-foreground sm:text-xl">
                {value}
              </p>
              <p className="text-sm text-foreground/90">{label}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
