import Link from "next/link";
import {
  Briefcase,
  CheckCircle2,
  GraphStar,
  TrendingUp,
  Wallet,
  type LucideIcon,
} from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const features: Feature[] = [
  {
    icon: Briefcase,
    title: "Plan any workflow",
    description:
      "Create boards for job searches, daily tasks, projects, and habits, with columns that fit your process.",
  },
  {
    icon: TrendingUp,
    title: "Focus on today",
    description:
      "Pin cards from any board or collect what's due and overdue, then get a schedule that fits your time and energy.",
  },
  {
    icon: CheckCircle2,
    title: "Keep moving",
    description:
      "Set due dates and priorities, break work into subtasks, and finish with focus sessions and a daily wrap-up.",
  },
  {
    icon: Wallet,
    title: "Know what you can spend",
    description:
      "Log expenses in one line, let recurring bills log themselves, and check your daily Safe-to-Spend.",
  },
];

export default async function Footer() {
  "use cache";

  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t border-border/70 bg-slate-50/70 transition-colors dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
        <section aria-labelledby="footer-features-title">
          <div className="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">
                Make room for what matters
              </p>
              <h2
                id="footer-features-title"
                className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-100 sm:text-3xl"
              >
                Everything you manage, in one place.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              Boards, daily tasks, habits, and spending work together, so you
              always know what to do next.
            </p>
          </div>

          <ul className="grid grid-cols-1 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, description }) => (
              <li
                key={title}
                className="group border-t border-zinc-200 py-6 first:border-t-0 first:pt-0 dark:border-zinc-800 lg:border-t-0 lg:border-l lg:px-8 lg:py-0 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
              >
                <Icon
                  className="mb-4 size-5 text-zinc-500 transition-colors duration-200 group-hover:text-zinc-950 dark:group-hover:text-white"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <h3 className="mb-2 text-[15px] font-semibold tracking-tight text-zinc-950 dark:text-zinc-100">
                  {title}
                </h3>
                <p className="max-w-xs text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-10 flex flex-col items-center justify-between gap-6 border-t border-border/70 pt-7 text-sm sm:flex-row">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-lg text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="flex size-9 items-center justify-center rounded-b-xl rounded-r-xl bg-primary text-primary-foreground shadow-sm">
              <GraphStar className="size-4" aria-hidden="true" />
            </span>
            <span className="font-semibold tracking-tight">LifE Fl◎W</span>
          </Link>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-muted-foreground"
          >
            <Link href="/" className="transition-colors hover:text-foreground">
              Home
            </Link>
            <Link
              href="/my-day"
              className="transition-colors hover:text-foreground"
            >
              My Day
            </Link>
            <Link
              href="/dashboard"
              className="transition-colors hover:text-foreground"
            >
              Boards
            </Link>
            <Link
              href="/money"
              className="transition-colors hover:text-foreground"
            >
              Money Flow
            </Link>
            <Link
              href="/about"
              className="transition-colors hover:text-foreground"
            >
              About
            </Link>
            <Link
              href="/sign-in"
              className="transition-colors hover:text-foreground"
            >
              Sign In
            </Link>
          </nav>

          <p className="text-center text-xs text-muted-foreground">
            © {year} Life Flow. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
