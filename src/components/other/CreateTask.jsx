import { ChevronDown, ClipboardPlus, Plus, RotateCcw } from "lucide-react";

const CreateTask = () => {
  const inputClasses =
    "h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#17604e] focus:ring-4 focus:ring-emerald-700/10";

  const labelClasses = "mb-2 block text-sm font-semibold text-slate-700";

  return (
    <section className="mt-10 rounded-3xl border border-slate-200/70 bg-white p-6 shadow-[0_10px_30px_rgba(12,43,38,0.06)] sm:p-8">
      {/* Section heading */}
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0c2b26] text-[#c8f169]">
          <ClipboardPlus size={22} />
        </div>

        <div>
          <h2 className="text-xl font-bold tracking-tight text-[#12211d]">
            Create new task
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Assign work to an employee with a clear deadline.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left fields */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="title" className={labelClasses}>
              Task title
            </label>
            <input
              id="title"
              type="text"
              placeholder="e.g. Design employee dashboard"
              className={inputClasses}
            />
          </div>

          <div>
            <label htmlFor="date" className={labelClasses}>
              Due date
            </label>
            <input id="date" type="date" className={inputClasses} />
          </div>

          <div>
            <label htmlFor="assignTo" className={labelClasses}>
              Assign to
            </label>

            <div className="relative">
              <select
                id="assignTo"
                defaultValue=""
                className={`${inputClasses} appearance-none pr-11 text-slate-400`}
              >
                <option value="" disabled>
                  Select employee
                </option>
                <option value="Faizan">Faizan</option>
                <option value="Sara Khan">Sara Khan</option>
                <option value="Ahmed Raza">Ahmed Raza</option>
                <option value="Zainab Noor">Zainab Noor</option>
              </select>

              <ChevronDown
                size={17}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>
          </div>

          <div>
            <label htmlFor="category" className={labelClasses}>
              Category
            </label>

            <div className="relative">
              <select
                id="category"
                defaultValue=""
                className={`${inputClasses} appearance-none pr-11 text-slate-400`}
              >
                <option value="" disabled>
                  Select category
                </option>
                <option value="Design">Design</option>
                <option value="Development">Development</option>
                <option value="Marketing">Marketing</option>
                <option value="Bug Fix">Bug Fix</option>
                <option value="Other">Other</option>
              </select>

              <ChevronDown
                size={17}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>
          </div>

          <div>
            <span className={labelClasses}>Priority</span>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                className="h-12 rounded-2xl border border-slate-200 bg-white text-sm font-semibold text-slate-600 transition hover:border-emerald-900/20 hover:text-[#0c2b26]"
              >
                Low
              </button>

              <button
                type="button"
                className="h-12 rounded-2xl bg-[#0c2b26] text-sm font-semibold text-white"
              >
                Medium
              </button>

              <button
                type="button"
                className="h-12 rounded-2xl border border-slate-200 bg-white text-sm font-semibold text-slate-600 transition hover:border-emerald-900/20 hover:text-[#0c2b26]"
              >
                High
              </button>
            </div>
          </div>
        </div>

        {/* Right fields */}
        <div className="flex flex-col">
          <label htmlFor="description" className={labelClasses}>
            Description
          </label>

          <textarea
            id="description"
            placeholder="Write a short and clear description of the task..."
            className="min-h-40 w-full flex-1 resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-sm leading-6 text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#17604e] focus:ring-4 focus:ring-emerald-700/10"
          />

          <div className="mt-5 flex gap-3">
            <button
              type="button"
              className="flex h-12 items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:text-[#12211d]"
            >
              <RotateCcw size={16} />
              Clear
            </button>

            <button
              type="button"
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-2xl bg-[#0c2b26] text-sm font-bold text-white shadow-[0_14px_30px_rgba(12,43,38,0.22)] transition hover:-translate-y-0.5 hover:bg-[#123a33] active:translate-y-0"
            >
              <Plus size={17} className="text-[#c8f169]" />
              Create Task
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CreateTask;
