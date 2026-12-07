import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import {
  ArrowRight,
  Bell,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Command,
  Flame,
  Layers,
  ListChecks,
  Wallet,
  type LucideIcon,
} from "lucide-react";

type Feature = {
  icon: LucideIcon;
  module: "Focus Flow" | "Money Flow";
  title: string;
  description: string;
  span: string;
  illustrationSrc: string;
  illustrationAlt: string;
  preview: ReactNode;
};

function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full bg-zinc-200/80 px-2.5 py-1 text-[11px] font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
      {children}
    </span>
  );
}

const features: Feature[] = [
  {
    icon: Layers,
    module: "Focus Flow",
    title: "Boards for the way you work",
    description:
      "Organize job searches, projects, daily tasks, and habits with ready-made templates or your own columns.",
    span: "lg:col-span-4",
    illustrationSrc: "/illustrations/task-list.svg",
    illustrationAlt: "Person organizing tasks on a list",
    preview: (
      <div className="grid w-full grid-cols-3 gap-2 text-[11px]">
        {[
          ["Wish List", ["Stripe", "Vercel"]],
          ["Applied", ["Google"]],
          ["Interviewing", ["Notion"]],
        ].map(([column, cards]) => (
          <div
            key={column as string}
            className="rounded-lg bg-zinc-200/60 p-2 dark:bg-zinc-800/60"
          >
            <p className="mb-2 font-semibold text-zinc-600 dark:text-zinc-400">
              {column}
            </p>
            <div className="space-y-1.5">
              {(cards as string[]).map((card) => (
                <div
                  key={card}
                  className="rounded-md bg-white px-2 py-1.5 text-zinc-800 shadow-sm dark:bg-zinc-950 dark:text-zinc-200"
                >
                  {card}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    icon: CheckCircle2,
    module: "Focus Flow",
    title: "Cards with the right details",
    description:
      "Due dates, priorities, subtasks, time estimates, and job details in one card. Pin any card to My Day.",
    span: "lg:col-span-2",
    illustrationSrc: "/illustrations/to-do-list.svg",
    illustrationAlt: "Person checking items on a to-do list",
    preview: (
      <div className="w-full rounded-lg bg-white p-3 text-xs shadow-sm dark:bg-zinc-950">
        <p className="font-medium text-zinc-900 dark:text-zinc-100">
          Frontend Engineer
        </p>
        <p className="mt-0.5 text-zinc-500">Google</p>
        <div className="mt-3 flex flex-wrap items-center gap-3 text-zinc-500">
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="size-3.5" aria-hidden="true" /> Dec 5
          </span>
          <span className="inline-flex items-center gap-1">
            <ListChecks className="size-3.5" aria-hidden="true" /> 2/4
          </span>
          <span className="font-medium text-red-600 dark:text-red-400">
            High
          </span>
        </div>
      </div>
    ),
  },
  {
    icon: Command,
    module: "Focus Flow",
    title: "Capture in one line",
    description:
      "Press Ctrl+K or Cmd+K and type a task the way you'd say it. The date, priority, and duration fill themselves in.",
    span: "lg:col-span-3",
    illustrationSrc: "/illustrations/add-tasks.svg",
    illustrationAlt: "Person adding tasks to a list",
    preview: (
      <div className="w-full space-y-3">
        <div className="flex items-center rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-xs dark:border-zinc-700 dark:bg-zinc-950">
          <kbd className="mr-2 rounded border border-zinc-300 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-700">
            Ctrl K
          </kbd>
          <span className="truncate text-zinc-900 dark:text-zinc-100">
            Apply to Google tomorrow high priority 1h
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Chip>Tomorrow</Chip>
          <Chip>High</Chip>
          <Chip>1 hour</Chip>
          <Chip>Job Hunt</Chip>
        </div>
      </div>
    ),
  },
  {
    icon: Clock3,
    module: "Focus Flow",
    title: "Focus and daily review",
    description:
      "Pomodoro sessions log the real time you spend on each task. At wrap-up, move unfinished work to tomorrow.",
    span: "lg:col-span-3",
    illustrationSrc: "/illustrations/todo-app.svg",
    illustrationAlt: "Task checklist displayed on a phone",
    preview: (
      <div className="w-full rounded-lg bg-zinc-950 px-4 py-4 text-center text-zinc-100 dark:bg-black">
        <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
          Focus
        </p>
        <p className="mt-1 font-mono text-3xl font-semibold">24:13</p>
        <p className="mt-1 text-[11px] text-zinc-400">
          Estimated 1h · Actual 35m
        </p>
      </div>
    ),
  },
  {
    icon: Wallet,
    module: "Money Flow",
    title: "One daily spending number",
    description:
      "Your income, fixed bills, and savings goal become one Safe-to-Spend amount for today. Recurring bills log themselves.",
    span: "lg:col-span-3",
    illustrationSrc: "/illustrations/add-a-note.svg",
    illustrationAlt: "Person adding a note",
    preview: (
      <div className="flex w-full items-end justify-between rounded-lg bg-white p-4 shadow-sm dark:bg-zinc-950">
        <div>
          <p className="text-[11px] text-zinc-500">Safe to spend today</p>
          <p className="mt-1 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            $38.00
          </p>
        </div>
        <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
          On pace
        </span>
      </div>
    ),
  },
  {
    icon: Flame,
    module: "Money Flow",
    title: "Alerts and streaks",
    description:
      "Get warned 3 days before a bill renews, cap the categories that grew most, and build a no-spend streak.",
    span: "lg:col-span-3",
    illustrationSrc: "/illustrations/to-do-list.svg",
    illustrationAlt: "Person checking off a completed task",
    preview: (
      <div className="w-full space-y-2 text-xs">
        <div className="flex items-center gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-zinc-800 dark:text-zinc-200">
          <Bell className="size-3.5 shrink-0 text-amber-500" aria-hidden="true" />
          Netflix ($15.00) renews in 2 days
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-orange-500/10 px-3 py-1 font-medium text-orange-600 dark:text-orange-400">
          <Flame className="size-3.5" aria-hidden="true" /> 4-day no-spend streak
        </span>
      </div>
    ),
  },
];

const steps = [
  {
    title: "Choose a board",
    description: "Open Boards and create a Job Hunt, Daily To-Do, or blank board.",
  },
  {
    title: "Add cards",
    description:
      "Add a task or application, then open it to set a due date, priority, subtasks, and estimated time.",
  },
  {
    title: "Capture and plan",
    description:
      "Use Ctrl/Cmd+K for quick capture. In My Day, set your start time, energy, and hours, then auto-plan.",
  },
  {
    title: "Focus and review",
    description:
      "Start a focus timer from a planned task, then use the daily wrap-up to review or reschedule.",
  },
  {
    title: "Set up Money Flow",
    description:
      "Open Money Flow and select Set budget to enter your income, savings goal, and currency.",
  },
  {
    title: "Log spending and wrap up",
    description:
      "Type “lunch 12” or “netflix $15 monthly”. At 6:00 PM, review today and claim a no-spend day.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white transition-colors dark:bg-zinc-950">
      <section className="overflow-hidden border-zinc-200 bg-zinc-50/80 dark:border-zinc-900 dark:bg-zinc-950">
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-6 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:py-14">
          <div className="max-w-3xl text-center lg:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-zinc-500 dark:text-zinc-400">
              About Life Flow
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight text-zinc-950 dark:text-white sm:text-5xl lg:text-6xl">
              Make space for{" "}
              <span className="text-red-600 dark:text-white/50">what matters.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400 lg:mx-0">
              One workspace for your tasks, projects, job search, and daily
              spending. Capture things quickly, plan a realistic day, and focus on
              one next step at a time.
            </p>
          </div>

          <div className="relative mx-auto h-64 w-full max-w-md sm:h-72 lg:h-80 lg:max-w-xl">
            <div className="absolute inset-8 rounded-full bg-red-500/10 blur-3xl" />
            <Image
              src="/illustrations/add-tasks.svg"
              alt="A person planning tasks at a laptop"
              fill
              sizes="(min-width: 1024px) 576px, 90vw"
              className="object-contain"
              priority
            />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="features-heading"
        className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-10"
      >
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="features-heading"
            className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl"
          >
            What you can do
          </h2>
          <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
            Focus Flow plans your work. Money Flow keeps your spending on track.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {features.map(({ icon: Icon, module, title, description, span, illustrationSrc, illustrationAlt, preview }) => (
            <article
              key={title}
              className={`flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:border-zinc-700 ${span}`}
            >
              <div
                aria-hidden="true"
                className="flex h-44 items-center gap-3 border-b border-zinc-200 bg-gradient-to-br from-red-50/70 via-zinc-50 to-white px-5 dark:border-zinc-800 dark:from-red-950/20 dark:via-zinc-900/80 dark:to-zinc-900/40"
              >
                <div className="min-w-0 flex-1">{preview}</div>
                <div className="relative h-32 w-24 shrink-0 sm:w-28">
                  <Image
                    src={illustrationSrc}
                    alt={illustrationAlt}
                    fill
                    sizes="(min-width: 1024px) 140px, 112px"
                    className="object-contain drop-shadow-sm"
                  />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  <Icon className="size-3.5 text-red-600 dark:text-zinc-300" aria-hidden="true" />
                  {module}
                </p>
                <h3 className="mt-2 text-base font-semibold text-zinc-950 dark:text-zinc-50">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="how-to-use-heading"
        className="border-t border-zinc-200 bg-zinc-50/60 dark:border-zinc-900 dark:bg-zinc-900/20"
      >
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="how-to-use-heading"
              className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl"
            >
              Get started in six steps
            </h2>
            <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
              Start with one board and add more workflows whenever you need them.
            </p>
          </div>

          <ol className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="border-t border-zinc-300 pt-5 dark:border-zinc-800">
                <span className="font-mono text-sm font-medium text-red-600 dark:text-zinc-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-semibold text-zinc-950 dark:text-zinc-50">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 rounded-2xl text-black dark:text-white text-center md:flex-row md:text-left">
          <div>
            <h2 className="text-2xl font-semibold ">
              Ready to move your plans forward?
            </h2>
            <p className="mt-2 text-sm ">
              Create a board, capture your work, and let My Day and Money Flow
              guide your next step.
            </p>
          </div>
          <Link
            href="/dashboard"
            className={`${buttonVariants({ size: "lg" })} h-11 shrink-0 bg-white px-6 font-semibold text-zinc-950 hover:bg-zinc-200`}
          >
            Go to Dashboard
            <ArrowRight className="ml-1 size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
