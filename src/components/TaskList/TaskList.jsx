import { useState } from "react";
import {
  CalendarDays,
  CircleCheck,
  ClipboardCheck,
  Flag,
  Inbox,
  Tag,
  TriangleAlert,
} from "lucide-react";

const TaskList = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const tasks = [
    {
      id: 1,
      title: "Design employee dashboard",
      description:
        "Create a clean dashboard layout with task statistics and recent activity.",
      status: "New",
      priority: "High",
      category: "Design",
      dueDate: "24 Dec 2026",
    },
    {
      id: 2,
      title: "Connect authentication API",
      description:
        "Integrate the login form with the backend and handle protected routes.",
      status: "Accepted",
      priority: "Medium",
      category: "Development",
      dueDate: "26 Dec 2026",
    },
    {
      id: 3,
      title: "Build employee profile page",
      description:
        "Show employee details, department, role and contact information.",
      status: "Completed",
      priority: "Low",
      category: "Development",
      dueDate: "20 Dec 2026",
    },
    {
      id: 4,
      title: "Fix attendance report export",
      description:
        "Resolve the failed CSV export and verify the generated report data.",
      status: "Failed",
      priority: "High",
      category: "Bug Fix",
      dueDate: "22 Dec 2026",
    },
  ];

  const statusConfig = {
    New: {
      icon: Inbox,
      chipClasses: "bg-[#eef7d8] text-[#4d7c0f]",
      accentClasses: "bg-[#84cc16]",
    },
    Accepted: {
      icon: ClipboardCheck,
      chipClasses: "bg-amber-50 text-amber-700",
      accentClasses: "bg-amber-500",
    },
    Completed: {
      icon: CircleCheck,
      chipClasses: "bg-emerald-50 text-emerald-700",
      accentClasses: "bg-emerald-600",
    },
    Failed: {
      icon: TriangleAlert,
      chipClasses: "bg-red-50 text-red-600",
      accentClasses: "bg-red-500",
    },
  };

  const priorityClasses = {
    High: "bg-red-50 text-red-600",
    Medium: "bg-amber-50 text-amber-700",
    Low: "bg-slate-100 text-slate-500",
  };

  const visibleTasks =
    activeFilter === "All"
      ? tasks
      : tasks.filter((task) => task.status === activeFilter);

  return (
    <section className="mt-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#5b7a6e]">
            Task Board
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#12211d]">
            Your tasks
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {["All", "New", "Accepted", "Completed", "Failed"].map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeFilter === filter
                  ? "bg-[#0c2b26] text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-900/20 hover:text-[#0c2b26]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {visibleTasks.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <p className="text-base font-semibold text-[#12211d]">
            No {activeFilter.toLowerCase()} tasks
          </p>
          <p className="mt-1 text-sm text-slate-400">
            Jab is status ki task ayegi to yahan nazar ayegi.
          </p>
        </div>
      ) : (
        <div
          id="tasklist"
          className="mt-6 flex snap-x gap-5 overflow-x-auto pb-4"
        >
          {visibleTasks.map((task) => {
            const status = statusConfig[task.status];
            const StatusIcon = status.icon;

            return (
              <article
                key={task.id}
                className="relative flex w-80 shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-white p-6 pt-7 shadow-[0_10px_30px_rgba(12,43,38,0.06)] transition hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(12,43,38,0.10)]"
              >
                {/* Status accent bar */}
                <span
                  className={`absolute inset-x-0 top-0 h-1.5 ${status.accentClasses}`}
                />

                <div className="flex items-center justify-between">
                  <span
                    className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${status.chipClasses}`}
                  >
                    <StatusIcon size={13} />
                    {task.status}
                  </span>

                  <span
                    className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${priorityClasses[task.priority]}`}
                  >
                    <Flag size={12} />
                    {task.priority}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold leading-snug tracking-tight text-[#12211d]">
                  {task.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-6 text-slate-500">
                  {task.description}
                </p>

                <span className="mt-5 flex w-fit items-center gap-1.5 rounded-full bg-[#f4f6f1] px-3 py-1.5 text-xs font-semibold text-slate-500">
                  <Tag size={12} />
                  {task.category}
                </span>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                  <span className="flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-500">
                    <CalendarDays size={13} />
                    {task.dueDate}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default TaskList;
