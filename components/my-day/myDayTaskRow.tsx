"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CalendarDays,
  Check,
  Clock3,
  ListChecks,
  Pencil,
  Play,
  Repeat2,
  SunDim,
} from "lucide-react";
import { toast } from "sonner";
import { setCardCompletion } from "@/lib/action/jobApplication";
import { updateMyDayAssignment } from "@/lib/action/myDay";
import { getTaskEffort } from "@/lib/dailyPlanning";
import type { MyDayCard } from "@/lib/models/models.types";
import EditJobApplicationDialog from "@/components/board/editJobDialog";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface MyDayTaskRowProps {
  card: MyDayCard;
  onStartFocus: () => void;
}

const priorityStyles = {
  high: "bg-rose-500",
  medium: "bg-amber-400",
  low: "bg-sky-400",
} as const;

const effortStyles = {
  heavy: "text-amber-600 dark:text-amber-300",
  moderate: "text-blue-600 dark:text-blue-300",
  light: "text-emerald-600 dark:text-emerald-300",
} as const;

function formatDuration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  if (!hours) return `${remainder}m`;
  return remainder ? `${hours}h ${remainder}m` : `${hours}h`;
}

function localDateKey(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function getDueLabel(value: MyDayCard["dueDate"]) {
  if (!value) return null;
  const due = new Date(value);
  if (Number.isNaN(due.getTime())) return null;

  // Due dates are stored as UTC midnight, so compare by UTC calendar day.
  const dueKey = due.toISOString().slice(0, 10);
  const today = new Date();
  const todayKey = localDateKey(today);
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  if (dueKey < todayKey) return { text: "Overdue", tone: "overdue" as const };
  if (dueKey === todayKey) return { text: "Today", tone: "today" as const };
  if (dueKey === localDateKey(tomorrow)) {
    return { text: "Tomorrow", tone: "default" as const };
  }
  return {
    text: due.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    }),
    tone: "default" as const,
  };
}

export default function MyDayTaskRow({ card, onStartFocus }: MyDayTaskRowProps) {
  const router = useRouter();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [isDone, setIsDone] = useState(Boolean(card.isCompleted));

  const title = card.title || card.position;
  const due = getDueLabel(card.dueDate);
  const subtaskTotal = card.subtasks?.length ?? 0;
  const subtaskDone =
    card.subtasks?.filter((subtask) => subtask.isCompleted).length ?? 0;
  const estimate = card.estimatedDurationMinutes ?? 30;
  const actual = card.actualDurationMinutes ?? 0;
  const effort =
    card.boardType === "job_tracker"
      ? null
      : getTaskEffort({
          id: card._id,
          title,
          boardType: card.boardType,
          columnName: card.columnName,
          effort: card.effort,
          estimatedDurationMinutes: card.estimatedDurationMinutes,
        });

  async function handleToggle(event: React.MouseEvent) {
    event.stopPropagation();
    if (isBusy) return;
    const next = !isDone;
    setIsBusy(true);
    setIsDone(next);
    try {
      const result = await setCardCompletion(card._id, next);
      if (result.error) {
        setIsDone(!next);
        toast.error(result.error);
        return;
      }
      toast.success(next ? "Task completed" : "Task reopened", {
        description: title,
      });
      router.refresh();
    } catch (err) {
      setIsDone(!next);
      toast.error(err instanceof Error ? err.message : "Could not update task");
    } finally {
      setIsBusy(false);
    }
  }

  async function handleRemove(event: React.MouseEvent) {
    event.stopPropagation();
    if (isBusy) return;
    setIsBusy(true);
    try {
      const result = await updateMyDayAssignment(card._id, "remove");
      if (result.error) {
        toast.error(result.error);
        return;
      }
      toast.success("Removed from My Day", { description: title });
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update task");
    } finally {
      setIsBusy(false);
    }
  }

  return (
    <>
      <li
        onClick={() => setIsEditOpen(true)}
        className={`group relative flex cursor-pointer items-center gap-3 px-4 py-3 transition-colors hover:bg-muted/40 ${
          isBusy ? "pointer-events-none opacity-60" : ""
        }`}
      >
        {card.priority && (
          <span
            aria-hidden
            className={`absolute inset-y-2 left-0 w-0.5 rounded-full ${priorityStyles[card.priority]}`}
          />
        )}

        <button
          type="button"
          aria-label={isDone ? "Mark task incomplete" : "Mark task complete"}
          onClick={handleToggle}
          className={`flex size-5 shrink-0 items-center justify-center rounded-full border-2 transition-all ${
            isDone
              ? "border-emerald-500 bg-emerald-500 text-white"
              : "border-muted-foreground/40 text-transparent hover:border-emerald-500 hover:text-emerald-500/60"
          }`}
        >
          <Check className="size-3" strokeWidth={3} />
        </button>

        <div className="min-w-0 flex-1">
          <p
            className={`truncate text-sm font-medium ${
              isDone ? "text-muted-foreground line-through" : "text-foreground"
            }`}
          >
            {title}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <span className="truncate">
              {card.boardName}
              <span className="text-muted-foreground/50"> / </span>
              {card.columnName}
            </span>
            {due && (
              <span
                className={`inline-flex items-center gap-1 ${
                  due.tone === "overdue"
                    ? "font-medium text-rose-500"
                    : due.tone === "today"
                      ? "font-medium text-primary"
                      : ""
                }`}
              >
                <CalendarDays className="size-3" />
                {due.text}
              </span>
            )}
            {card.boardType !== "job_tracker" && (
              <span className="inline-flex items-center gap-1">
                <Clock3 className="size-3" />
                {formatDuration(estimate)}
                {actual > 0 && (
                  <span className="text-muted-foreground/70">
                    {" "}
                    ({formatDuration(actual)} spent)
                  </span>
                )}
              </span>
            )}
            {subtaskTotal > 0 && (
              <span className="inline-flex items-center gap-1">
                <ListChecks className="size-3" />
                {subtaskDone}/{subtaskTotal}
              </span>
            )}
            {card.repeatDaily && (
              <span className="inline-flex items-center gap-1">
                <Repeat2 className="size-3" />
                {card.streakCount ?? 0}d
              </span>
            )}
            {effort && (
              <span className={`capitalize ${effortStyles[effort]}`}>
                {effort}
              </span>
            )}
          </div>
        </div>

        {card.priority === "high" && (
          <span className="hidden shrink-0 rounded-md bg-rose-500/10 px-2 py-0.5 text-[11px] font-medium text-rose-500 sm:inline">
            High
          </span>
        )}

        <div
          className="flex shrink-0 items-center gap-0.5 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
          onClick={(event) => event.stopPropagation()}
        >
          <Tooltip>
            <TooltipTrigger
              render={
                <button
                  type="button"
                  aria-label="Start focus"
                  onClick={onStartFocus}
                  className="rounded-md p-1.5 text-muted-foreground hover:bg-primary/10 hover:text-primary"
                />
              }
            >
              <Play className="size-4" />
            </TooltipTrigger>
            <TooltipContent>Start focus</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger
              render={
                <button
                  type="button"
                  aria-label="Edit task"
                  onClick={() => setIsEditOpen(true)}
                  className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                />
              }
            >
              <Pencil className="size-4" />
            </TooltipTrigger>
            <TooltipContent>Edit task</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger
              render={
                <button
                  type="button"
                  aria-label="Remove from My Day"
                  onClick={handleRemove}
                  className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                />
              }
            >
              <SunDim className="size-4" />
            </TooltipTrigger>
            <TooltipContent>Remove from My Day</TooltipContent>
          </Tooltip>
        </div>
      </li>

      <EditJobApplicationDialog
        key={`${card._id}-${isEditOpen ? "open" : "closed"}`}
        job={card}
        boardType={card.boardType}
        open={isEditOpen}
        onOpenChange={setIsEditOpen}
      />
    </>
  );
}
