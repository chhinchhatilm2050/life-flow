"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { CornerDownLeft, LayoutGrid, Sparkles } from "lucide-react";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

const previews = [
  {
    src: "/illustrations/todo-app.svg",
    alt: "Vector illustration of a daily to-do application",
    label: "My Day",
  },
  {
    src: "/illustrations/task-list.svg",
    alt: "Vector illustration of a task list",
    label: "Boards",
  },
  {
    src: "/illustrations/add-tasks.svg",
    alt: "Vector illustration for adding tasks",
    label: "Quick add",
  },
  {
    src: "/illustrations/to-do-list.svg",
    alt: "unDraw To do list illustration",
    label: "To do list",
  },
  {
    src: "/illustrations/add-a-note.svg",
    alt: "unDraw Add a Note illustration",
    label: "Add a Note",
  },
];

const captures = [
  "Apply to Stripe frontend role tomorrow high 1h",
  "Prep portfolio review today 30m",
  "lunch $12",
];

function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(REDUCED_MOTION);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
}

export default function TaskFlowPreview() {
  const reduceMotion = useReducedMotion();
  const [captureIndex, setCaptureIndex] = useState(0);
  const [typedLength, setTypedLength] = useState(0);
  const [selectedPreviewIndex, setSelectedPreviewIndex] = useState(0);
  const text = captures[captureIndex];
  const selectedPreview = previews[selectedPreviewIndex];
  const thumbnailPreviews = previews
    .map((preview, index) => ({ preview, index }))
    .filter(({ index }) => index !== selectedPreviewIndex);
  const complete = Boolean(reduceMotion) || typedLength >= text.length;

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setSelectedPreviewIndex((index) => (index + 1) % previews.length);
    }, 3000);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      const id = setTimeout(
        () => setCaptureIndex((current) => (current + 1) % captures.length),
        4200,
      );
      return () => clearTimeout(id);
    }

    if (typedLength < text.length) {
      const id = setTimeout(() => setTypedLength((length) => length + 1), 42);
      return () => clearTimeout(id);
    }

    const id = setTimeout(() => {
      setTypedLength(0);
      setCaptureIndex((current) => (current + 1) % captures.length);
    }, 2800);
    return () => clearTimeout(id);
  }, [typedLength, text.length, captureIndex, reduceMotion]);

  return (
    <div className="relative mx-auto w-full max-w-[640px] lg:mx-0 lg:ml-auto">
      <motion.div
        animate={
          reduceMotion
            ? undefined
            : { opacity: [0.35, 0.7, 0.35], scale: [0.96, 1.04, 0.96] }
        }
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-8 -z-10 rounded-full bg-red-600/25 blur-3xl"
      />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="overflow-hidden rounded-[28px] border border-zinc-200/90 bg-white/90 shadow-2xl shadow-zinc-950/10 backdrop-blur-xl dark:border-rose-100/10 dark:bg-[#241e21]/95 dark:shadow-black/30"
      >
        <div className="flex items-center gap-3 border-b border-zinc-200 px-5 py-4 dark:border-rose-100/10 sm:px-6">
          <kbd className="shrink-0 rounded-md border border-zinc-300 px-2 py-1 font-mono text-xs text-zinc-500 dark:border-rose-100/20 dark:text-zinc-300">
            Ctrl K
          </kbd>
          <p className="min-w-0 flex-1 truncate font-mono text-sm text-zinc-900 dark:text-white sm:text-base">
            {reduceMotion ? text : text.slice(0, typedLength)}
            {!complete && (
              <span className="ml-px inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-red-500" />
            )}
          </p>
          <CornerDownLeft className="size-5 shrink-0 text-zinc-400" />
        </div>

        <div className="grid grid-cols-1 gap-3 p-3 sm:gap-4 sm:p-4 lg:grid-cols-[1.35fr_0.65fr]">
          <motion.div
            animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="group relative min-h-[250px] overflow-hidden rounded-[20px] border border-zinc-200 bg-zinc-100 sm:min-h-[330px] lg:min-h-[390px] dark:border-rose-100/10 dark:bg-[#30272b]"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selectedPreview.src}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? undefined : { opacity: 0, scale: 1.02 }}
                transition={{ duration: reduceMotion ? 0 : 0.3 }}
                className="absolute inset-0"
              >
                <Image
                  src={selectedPreview.src}
                  alt={selectedPreview.alt}
                  fill
                  sizes="(min-width: 1024px) 390px, 55vw"
                  className="object-contain bg-[#f7f3ed] p-4"
                  priority
                />
              </motion.div>
            </AnimatePresence>
            <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-zinc-950/75 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md dark:bg-[#34272c]/95">
              <LayoutGrid className="size-3.5" />
              {selectedPreview.label}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-rows-2">
            {thumbnailPreviews.map(({ preview, index }) => (
              <motion.div
                key={preview.src}
                animate={
                  reduceMotion
                    ? undefined
                    : { y: [0, index % 2 === 0 ? 5 : -5, 0] }
                }
                transition={{
                  duration: index % 2 === 0 ? 6 : 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="aspect-[1.25] min-h-0 lg:aspect-auto"
              >
                <button
                  type="button"
                  aria-label={`Show ${preview.label} in large preview`}
                  onClick={() => setSelectedPreviewIndex(index)}
                  className="relative size-full overflow-hidden rounded-[20px] border border-zinc-200 bg-zinc-100 text-left transition hover:border-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 dark:border-rose-100/10 dark:bg-[#30272b] dark:hover:border-rose-400"
                >
                  <Image
                    src={preview.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 190px, 25vw"
                    className="object-contain bg-[#f7f3ed] p-3"
                  />
                  <span className="absolute bottom-2 left-2 whitespace-nowrap rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-zinc-900 shadow-sm backdrop-blur-md dark:bg-[#34272c]/95 dark:text-rose-50">
                    {preview.label}
                  </span>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.9, rotate: -4 }}
        animate={{ opacity: 1, scale: 1, rotate: -2 }}
        transition={{ delay: 0.7, type: "spring", stiffness: 180, damping: 16 }}
        className="absolute -right-2 -top-5 hidden items-center gap-2 rounded-full border border-red-200 bg-white px-3 py-2 text-xs font-semibold text-red-600 shadow-lg dark:border-rose-100/10 dark:bg-[#292124] dark:text-rose-100 sm:flex"
      >
        <Sparkles className="size-3.5" />
        Life Flow
      </motion.div>
    </div>
  );
}
