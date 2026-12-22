import { Search, Users } from "lucide-react";

const AllTask = () => {
  const employees = [
    {
      id: 1,
      name: "Faizan",
      role: "Frontend Developer",
      initials: "FG",
      avatarClasses: "bg-[#0c2b26] text-[#c8f169]",
      newTasks: 2,
      activeTasks: 3,
      completedTasks: 8,
      failedTasks: 1,
      totalTasks: 14,
    },
    {
      id: 2,
      name: "Sara Khan",
      role: "UI Designer",
      initials: "SK",
      avatarClasses: "bg-[#fce7f3] text-[#be185d]",
      newTasks: 1,
      activeTasks: 2,
      completedTasks: 6,
      failedTasks: 0,
      totalTasks: 9,
    },
    {
      id: 3,
      name: "Ahmed Raza",
      role: "Backend Developer",
      initials: "AR",
      avatarClasses: "bg-[#dbeafe] text-[#1d4ed8]",
      newTasks: 3,
      activeTasks: 1,
      completedTasks: 5,
      failedTasks: 1,
      totalTasks: 10,
    },
    {
      id: 4,
      name: "Zainab Noor",
      role: "QA Engineer",
      initials: "ZN",
      avatarClasses: "bg-[#fef3c7] text-[#b45309]",
      newTasks: 0,
      activeTasks: 2,
      completedTasks: 7,
      failedTasks: 0,
      totalTasks: 9,
    },
  ];

  return (
    <section className="mt-8 rounded-3xl border border-slate-200/70 bg-white p-6 shadow-[0_10px_30px_rgba(12,43,38,0.06)] sm:p-8">
      {/* Section heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#eef7d8] text-[#4d7c0f]">
            <Users size={22} />
          </div>

          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#12211d]">
              Employee task overview
            </h2>
            <p className="mt-0.5 text-sm text-slate-500">
              Track every employee&apos;s workload at a glance.
            </p>
          </div>
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            size={17}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Search employee..."
            className="h-11 w-full rounded-2xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#17604e] focus:ring-4 focus:ring-emerald-700/10"
          />
        </div>
      </div>

      {/* Table */}
      <div className="mt-7 overflow-x-auto">
        <table className="w-full min-w-180 border-separate border-spacing-0 text-left">
          <thead>
            <tr className="bg-[#0c2b26] text-white">
              <th className="rounded-l-2xl px-5 py-4 text-xs font-bold uppercase tracking-widest">
                Employee
              </th>
              <th className="px-5 py-4 text-center text-xs font-bold uppercase tracking-widest">
                New
              </th>
              <th className="px-5 py-4 text-center text-xs font-bold uppercase tracking-widest">
                Active
              </th>
              <th className="px-5 py-4 text-center text-xs font-bold uppercase tracking-widest">
                Completed
              </th>
              <th className="px-5 py-4 text-center text-xs font-bold uppercase tracking-widest">
                Failed
              </th>
              <th className="rounded-r-2xl px-5 py-4 text-center text-xs font-bold uppercase tracking-widest">
                Total
              </th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id} className="transition hover:bg-[#f7f8f3]">
                <td className="border-b border-slate-100 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-sm font-bold ${employee.avatarClasses}`}
                    >
                      {employee.initials}
                    </span>

                    <div className="leading-tight">
                      <p className="font-semibold text-[#12211d]">
                        {employee.name}
                      </p>
                      <p className="mt-0.5 text-sm text-slate-400">
                        {employee.role}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="border-b border-slate-100 px-5 py-4 text-center">
                  <span className="inline-flex min-w-9 items-center justify-center rounded-full bg-[#eef7d8] px-2.5 py-1 text-sm font-bold text-[#4d7c0f]">
                    {employee.newTasks}
                  </span>
                </td>

                <td className="border-b border-slate-100 px-5 py-4 text-center">
                  <span className="inline-flex min-w-9 items-center justify-center rounded-full bg-amber-50 px-2.5 py-1 text-sm font-bold text-amber-700">
                    {employee.activeTasks}
                  </span>
                </td>

                <td className="border-b border-slate-100 px-5 py-4 text-center">
                  <span className="inline-flex min-w-9 items-center justify-center rounded-full bg-emerald-50 px-2.5 py-1 text-sm font-bold text-emerald-700">
                    {employee.completedTasks}
                  </span>
                </td>

                <td className="border-b border-slate-100 px-5 py-4 text-center">
                  <span className="inline-flex min-w-9 items-center justify-center rounded-full bg-red-50 px-2.5 py-1 text-sm font-bold text-red-600">
                    {employee.failedTasks}
                  </span>
                </td>

                <td className="border-b border-slate-100 px-5 py-4 text-center text-base font-bold text-[#12211d]">
                  {employee.totalTasks}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default AllTask;
