import { Bell, CalendarDays, Hand, LogOut } from "lucide-react";

const Header = () => {
  const today = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="flex flex-wrap items-center justify-between gap-5">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0c2b26] text-base font-bold text-[#c8f169] shadow-lg shadow-emerald-950/15">
          FG
        </div>

        <div>
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#5b7a6e]">
            <CalendarDays size={13} />
            {today}
          </p>

          <h1 className="mt-1 flex items-center gap-2.5 text-3xl font-bold tracking-tight text-[#12211d]">
            Hello,{" "}
            <span className="font-serif font-medium italic text-[#17604e]">
              Faizan
            </span>
            <Hand
              size={28}
              strokeWidth={2.2}
              className="-rotate-12 text-[#416115]"
            />
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Here&apos;s what&apos;s happening with your work today.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:border-emerald-900/20 hover:text-[#0c2b26]"
        >
          <Bell size={19} />
          <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-[#c8f169] ring-2 ring-white" />
        </button>

        <button
          type="button"
          className="flex h-11 items-center gap-2 rounded-2xl border border-red-200 bg-white px-5 text-sm font-semibold text-red-600 shadow-sm transition hover:bg-red-600 hover:text-white"
        >
          <LogOut size={17} />
          Log Out
        </button>
      </div>
    </header>
  );
};

export default Header;
