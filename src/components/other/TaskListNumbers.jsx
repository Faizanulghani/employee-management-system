import {
  CircleCheck,
  ClipboardCheck,
  Inbox,
  TriangleAlert,
} from "lucide-react";

const TaskListNumbers = () => {
  const cards = [
    {
      label: "New Tasks",
      count: 0,
      note: "Waiting for your review",
      icon: Inbox,
      iconClasses: "bg-[#eef7d8] text-[#4d7c0f]",
    },
    {
      label: "Completed Tasks",
      count: 0,
      note: "Finished successfully",
      icon: CircleCheck,
      iconClasses: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Accepted Tasks",
      count: 0,
      note: "Currently in progress",
      icon: ClipboardCheck,
      iconClasses: "bg-amber-50 text-amber-700",
    },
    {
      label: "Failed Tasks",
      count: 0,
      note: "Need your attention",
      icon: TriangleAlert,
      iconClasses: "bg-red-50 text-red-600",
    },
  ];

  return (
    <section className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <article
            key={card.label}
            className="rounded-3xl border border-slate-200/70 bg-white p-6 shadow-[0_10px_30px_rgba(12,43,38,0.06)] transition hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(12,43,38,0.10)]"
          >
            <div className="flex items-start justify-between">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl ${card.iconClasses}`}
              >
                <Icon size={22} />
              </div>

              <span className="rounded-full bg-[#f4f6f1] px-3 py-1 text-xs font-semibold text-slate-500">
                Today
              </span>
            </div>

            <h2 className="mt-6 text-4xl font-bold tracking-tight text-[#12211d]">
              {card.count}
            </h2>

            <h3 className="mt-1 text-base font-semibold text-slate-700">
              {card.label}
            </h3>

            <p className="mt-1 text-sm text-slate-400">{card.note}</p>
          </article>
        );
      })}
    </section>
  );
};

export default TaskListNumbers;
