import { useState } from "react";
import {
  Users,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CalendarDays,
  CircleCheck,
  ShieldCheck,
  Clock3,
  UserPlus,
  Wallet,
  ClipboardCheck,
} from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const submitHandler = (e) => {
    e.preventDefault();

    console.log({ email, rememberMe });
  };

  return (
    <main className="min-h-screen bg-[#e9eae3] p-3 sm:p-5">
      <style>
        {`
          @keyframes floatCard {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
        `}
      </style>

      <div className="mx-auto grid min-h-[calc(100vh-24px)] max-w-360 overflow-hidden rounded-[28px] bg-[#fafaf7] shadow-[0_24px_70px_rgba(20,35,30,0.14)] sm:min-h-[calc(100vh-40px)] lg:grid-cols-[1.05fr_0.95fr]">
        {/* LEFT SIDE - PRODUCT VISUAL */}
        <section className="relative hidden overflow-hidden bg-[#0c2b26] px-12 py-10 text-white lg:flex lg:flex-col xl:px-16">
          {/* Background decoration */}
          <div
            className="absolute inset-0 opacity-13"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)",
              backgroundSize: "46px 46px",
            }}
          />
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#c8f169]/20 blur-3xl" />
          <div className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl" />
          <div className="absolute right-16 top-40 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute right-28 top-52 h-40 w-40 rounded-full border border-white/10" />

          <div className="relative flex items-center justify-between">
            <span className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-[11px] font-semibold backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#c8f169]" />
              Live workspace
            </span>

            <span className="flex items-center gap-2 text-[12px] font-medium text-emerald-100/70">
              <CalendarDays size={15} />
              Today&apos;s overview
            </span>
          </div>

          <div className="relative mt-14 max-w-140">
            <h2 className="text-[44px] font-bold leading-[1.08] tracking-[-0.04em] xl:text-[52px]">
              People, attendance
              <br />
              and approvals.
              <br />
              <span className="font-serif font-medium italic tracking-normal text-[#c8f169]">
                Without the chaos.
              </span>
            </h2>

            <p className="mt-5 max-w-115 text-[15px] leading-7 text-emerald-50/70">
              One calm workspace for employee records, daily check-ins, leave
              requests and team operations.
            </p>
          </div>

          {/* Dashboard composition */}
          <div className="relative mt-12 flex-1">
            {/* Main card */}
            <div className="w-full max-w-130 -rotate-1 rounded-[26px] bg-white p-6 text-slate-900 shadow-[0_30px_70px_rgba(0,0,0,0.28)]">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[15px] font-bold tracking-[-0.02em]">
                    Team overview
                  </p>
                  <p className="mt-1 text-[12px] text-slate-400">
                    Attendance across all departments
                  </p>
                </div>

                <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-[11px] font-bold text-emerald-700">
                  87.5% present
                </span>
              </div>

              <div className="mt-7 grid grid-cols-3 gap-3">
                <div className="rounded-2xl bg-[#f4f6f1] p-4">
                  <p className="text-[11px] font-medium text-slate-500">
                    Employees
                  </p>
                  <p className="mt-2 text-[28px] font-bold leading-none tracking-[-0.04em]">
                    128
                  </p>
                </div>

                <div className="rounded-2xl bg-[#f4f6f1] p-4">
                  <p className="text-[11px] font-medium text-slate-500">
                    Present
                  </p>
                  <p className="mt-2 flex items-center gap-1.5 text-[28px] font-bold leading-none tracking-[-0.04em]">
                    112
                    <CircleCheck size={17} className="text-emerald-600" />
                  </p>
                </div>

                <div className="rounded-2xl bg-[#f4f6f1] p-4">
                  <p className="text-[11px] font-medium text-slate-500">
                    On leave
                  </p>
                  <p className="mt-2 text-[28px] font-bold leading-none tracking-[-0.04em]">
                    09
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <div className="mb-2.5 flex items-center justify-between text-[11px] font-medium text-slate-500">
                  <span>Checked in today</span>
                  <span>112 of 128</span>
                </div>

                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-[#17604e]"
                    style={{ width: "87.5%" }}
                  />
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
                <div className="flex -space-x-2.5">
                  {[
                    ["AK", "bg-[#dbeafe] text-[#1d4ed8]"],
                    ["SR", "bg-[#fce7f3] text-[#be185d]"],
                    ["MH", "bg-[#fef3c7] text-[#b45309]"],
                    ["ZN", "bg-[#dcfce7] text-[#15803d]"],
                  ].map(([initials, classes]) => (
                    <span
                      key={initials}
                      className={`flex h-9 w-9 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold ${classes}`}
                    >
                      {initials}
                    </span>
                  ))}

                  <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-[#0c2b26] text-[10px] font-bold text-white">
                    +104
                  </span>
                </div>

                <p className="text-right text-[11px] leading-5 text-slate-400">
                  Engineering, HR, Sales
                  <br />
                  <span className="font-semibold text-slate-600">
                    and 5 more teams
                  </span>
                </p>
              </div>
            </div>

            {/* Floating new joiner card */}
            <div className="absolute -top-8 right-0 w-57.5 rounded-3xl border border-white/15 bg-white/10 p-4 shadow-2xl backdrop-blur-xl animate-[floatCard_6s_ease-in-out_infinite] xl:right-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#c8f169] text-[#0c2b26]">
                  <UserPlus size={18} />
                </div>

                <div>
                  <p className="text-[13px] font-bold">New joiner</p>
                  <p className="text-[11px] text-emerald-50/60">
                    Sara Khan · Designer
                  </p>
                </div>
              </div>

              <p className="mt-3 rounded-xl bg-black/15 px-3 py-2 text-[11px] font-medium text-emerald-50/80">
                Onboarding starts today
              </p>
            </div>

            {/* Floating leave card */}
            <div className="absolute bottom-2 right-2 flex w-62.5 items-center gap-3 rounded-3xl bg-[#c8f169] p-4 text-[#0c2b26] shadow-[0_24px_50px_rgba(0,0,0,0.25)] animate-[floatCard_7s_ease-in-out_infinite] xl:right-10">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#0c2b26] text-[#c8f169]">
                <ClipboardCheck size={18} />
              </div>

              <div>
                <p className="text-[13px] font-bold">Leave approved</p>
                <p className="text-[11px] font-medium opacity-70">
                  Ahmed R. · 3 working days
                </p>
              </div>
            </div>
          </div>

          {/* Feature pills */}
          <div className="relative mt-10 flex flex-wrap gap-2.5">
            {[
              [Clock3, "Smart attendance"],
              [ClipboardCheck, "Fast approvals"],
              [Wallet, "Payroll-ready data"],
            ].map(([Icon, label]) => (
              <span
                key={label}
                className="flex items-center gap-2 rounded-full border border-white/15 bg-white/7 px-4 py-2.5 text-[12px] font-semibold text-emerald-50/85 backdrop-blur"
              >
                <Icon size={15} className="text-[#c8f169]" />
                {label}
              </span>
            ))}
          </div>
        </section>

        {/* RIGHT SIDE - LOGIN FORM */}
        <section className="flex flex-col px-6 py-8 sm:px-12 lg:px-16 lg:py-10 xl:px-20">
          {/* Logo */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0c2b26] text-[#c8f169] shadow-lg shadow-emerald-950/15">
                <Users size={21} />
              </div>

              <div className="leading-tight">
                <p className="text-[19px] font-bold tracking-[-0.03em] text-[#12211d]">
                  PeopleFlow
                </p>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-slate-400">
                  HR Workspace
                </p>
              </div>
            </div>

            <span className="hidden items-center gap-1.5 rounded-full border border-emerald-900/10 bg-emerald-50 px-3 py-1.5 text-[11px] font-semibold text-emerald-800 sm:flex">
              <ShieldCheck size={13} />
              Secure access
            </span>
          </div>

          {/* Form */}
          <div className="mx-auto flex w-full max-w-105 flex-1 flex-col justify-center py-14">
            <p className="mb-4 text-[12px] font-bold uppercase tracking-[0.18em] text-[#5b7a6e]">
              Employee Management
            </p>

            <h1 className="text-[42px] font-bold leading-[1.04] tracking-[-0.045em] text-[#12211d] sm:text-[48px]">
              Welcome back
              <br />
              to your{" "}
              <span className="font-serif font-medium italic tracking-normal text-[#17604e]">
                team.
              </span>
            </h1>

            <p className="mt-5 max-w-95 text-[15px] leading-7 text-slate-500">
              Sign in to manage employees, attendance, leave requests and
              everyday HR operations.
            </p>

            <form onSubmit={submitHandler} className="mt-10 space-y-5">
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-[13px] font-semibold text-slate-700"
                >
                  Work email
                </label>

                <div className="group relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-[#17604e]"
                  />

                  <input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="h-13.5 w-full rounded-2xl border border-slate-200 bg-white pl-11 pr-4 text-[15px] text-slate-900 shadow-[0_2px_10px_rgba(15,23,42,0.03)] outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#17604e] focus:ring-4 focus:ring-emerald-700/10"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="text-[13px] font-semibold text-slate-700"
                  >
                    Password
                  </label>

                  <button
                    type="button"
                    className="text-[12px] font-semibold text-[#17604e] transition hover:text-[#0c2b26] hover:underline hover:underline-offset-4"
                  >
                    Forgot password?
                  </button>
                </div>

                <div className="group relative">
                  <Lock
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-[#17604e]"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="h-13.5 w-full rounded-2xl border border-slate-200 bg-white pl-11 pr-12 text-[15px] text-slate-900 shadow-[0_2px_10px_rgba(15,23,42,0.03)] outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#17604e] focus:ring-4 focus:ring-emerald-700/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Remember me */}
              <label
                htmlFor="remember"
                className="flex w-fit cursor-pointer items-center gap-2.5 pt-1"
              >
                <input
                  id="remember"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 cursor-pointer rounded accent-[#17604e]"
                />
                <span className="text-[13px] font-medium text-slate-600">
                  Keep me signed in
                </span>
              </label>

              {/* Submit */}
              <button
                type="submit"
                className="group flex h-13.5 w-full items-center justify-center gap-2 rounded-2xl bg-[#0c2b26] text-[14px] font-bold text-white shadow-[0_14px_30px_rgba(12,43,38,0.22)] transition hover:-translate-y-0.5 hover:bg-[#123a33] hover:shadow-[0_18px_36px_rgba(12,43,38,0.26)] active:translate-y-0"
              >
                Sign in to workspace
                <ArrowRight
                  size={17}
                  className="text-[#c8f169] transition-transform group-hover:translate-x-1"
                />
              </button>
            </form>

            <div className="mt-8 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.14em] text-slate-400">
              <span className="h-px flex-1 bg-slate-200" />
              Protected by your organization
              <span className="h-px flex-1 bg-slate-200" />
            </div>

            <p className="mt-6 text-center text-[13px] text-slate-500">
              New employee?{" "}
              <span className="font-semibold text-[#17604e]">
                Contact your HR admin
              </span>{" "}
              for access.
            </p>
          </div>

          <div className="flex items-center justify-between text-[11px] font-medium text-slate-400">
            <span>© 2026 PeopleFlow</span>
            <span className="hidden sm:block">Privacy · Terms · Support</span>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Login;
