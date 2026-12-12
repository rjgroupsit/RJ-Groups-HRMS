import type { ReactNode } from "react";

interface HrmsHighlight {
  id: string;
  lineOne: string;
  lineTwo: string;
  icon: ReactNode;
}

const HRMS_HIGHLIGHTS: HrmsHighlight[] = [
  {
    id: "employee-management",
    lineOne: "Employee",
    lineTwo: "Management",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8"
        aria-hidden="true"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="3.5" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a3.5 3.5 0 0 1 0 6.75" />
      </svg>
    ),
  },
  {
    id: "attendance-leave",
    lineOne: "Attendance",
    lineTwo: "& Leave",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8"
        aria-hidden="true"
      >
        <rect x="3" y="4" width="18" height="17" rx="2.5" />
        <path d="M16 2v4" />
        <path d="M8 2v4" />
        <path d="M3 10h18" />
        <path d="m9 15 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: "payroll-payslip",
    lineOne: "Payroll",
    lineTwo: "& Payslip",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8"
        aria-hidden="true"
      >
        <ellipse cx="9" cy="7" rx="5" ry="2.5" />
        <path d="M4 7v5c0 1.38 2.24 2.5 5 2.5s5-1.12 5-2.5V7" />
        <path d="M4 12v5c0 1.38 2.24 2.5 5 2.5 1.3 0 2.48-.25 3.37-.66" />
        <circle cx="17" cy="15.5" r="4" />
        <path d="M17 13.7v3.6" />
        <path d="M15.8 14.8c0-.5.55-.85 1.2-.85s1.2.35 1.2.8-.55.75-1.2.8-1.2.35-1.2.8.55.8 1.2.8 1.2-.35 1.2-.8" />
      </svg>
    ),
  },
  {
    id: "performance-reports",
    lineOne: "Performance",
    lineTwo: "& Reports",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8"
        aria-hidden="true"
      >
        <path d="M4 19h16" />
        <path d="M6 16v-3" />
        <path d="M10.5 16v-5" />
        <path d="M15 16v-7" />
        <path d="M19.5 16V7" />
        <path d="m5 10.5 5.5-3.5 3.5 2 5.5-4.5" />
        <path d="M16.5 4.5h3v3" />
      </svg>
    ),
  },
];

/**
 * Left-hand editorial hero section introducing the RJ Groups HRMS platform.
 */
export function LoginBranding() {
  return (
    <section aria-labelledby="hrms-hero-heading" className="space-y-4 sm:space-y-5 lg:space-y-5 xl:space-y-6 2xl:space-y-8">
      <div className="space-y-2.5 sm:space-y-3 lg:space-y-3 xl:space-y-3.5">
        <div className="inline-flex items-center rounded-full border border-[#F4D9A0]/45 bg-[#3A2719]/70 px-4 py-1 shadow-[inset_0_1px_0_rgba(244,217,160,0.22)] backdrop-blur-sm sm:px-5 sm:py-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F4D9A0] sm:text-xs lg:text-[13px]">
            RJ Groups HRMS
          </span>
        </div>

        <h1
          id="hrms-hero-heading"
          className="font-serif text-[3.5rem] font-bold leading-[0.92] tracking-[0.04em] bg-gradient-to-b from-[#FDF3DE] via-[#F4D9A0] to-[#CFA158] bg-clip-text text-transparent drop-shadow-[0_6px_22px_rgba(0,0,0,0.45)] sm:text-[4.5rem] lg:text-[clamp(4.25rem,8.5vh,6.25rem)] xl:text-[clamp(4.75rem,9.5vh,7.25rem)]"
        >
          HRMS
        </h1>

        <h2 className="font-serif text-2xl font-semibold leading-[1.12] tracking-tight text-[#FAF0DC] sm:text-3xl lg:text-[clamp(1.75rem,3.4vh,2.45rem)] xl:text-[clamp(2rem,3.8vh,2.9rem)]">
          Human Resource
          <span className="block">Management System</span>
        </h2>

        <p className="max-w-xl text-sm leading-relaxed text-[#E4D4BF]/90 sm:text-base lg:text-[16px] xl:text-[18px]">
          A centralized platform to manage your people, operations and
          workplace activities.
        </p>
      </div>

      <ul
        aria-label="Core HRMS capabilities"
        className="grid grid-cols-2 gap-4 pt-1 sm:grid-cols-4 sm:gap-0 sm:pt-1.5"
      >
        {HRMS_HIGHLIGHTS.map((item, index) => (
          <li
            key={item.id}
            className={`flex flex-col items-center text-center sm:px-3 lg:px-4 xl:px-5 ${
              index === 0 ? "sm:pl-0" : ""
            } ${
              index < HRMS_HIGHLIGHTS.length - 1
                ? "sm:border-r sm:border-[#F4D9A0]/20"
                : "sm:pr-0"
            }`}
          >
            <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#F4D9A0]/35 bg-gradient-to-b from-[#5B4632]/65 to-[#2B1D13]/85 text-[#F4D9A0] shadow-[0_8px_18px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(244,217,160,0.28)] sm:h-13 sm:w-13 lg:h-14 lg:w-14 xl:h-[60px] xl:w-[60px] 2xl:h-[68px] 2xl:w-[68px]">
              {item.icon}
            </div>
            <span className="text-xs font-medium leading-tight text-[#EFE2D0] sm:text-[13px] lg:text-sm xl:text-[15px]">
              {item.lineOne}
              <span className="block">{item.lineTwo}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
