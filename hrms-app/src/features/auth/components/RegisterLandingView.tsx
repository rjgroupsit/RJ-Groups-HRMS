import { LoginBranding } from "@/src/features/auth/components/LoginBranding";
import { LoginForm } from "@/src/features/auth/components/LoginForm";
import { LoginHeader } from "@/src/features/auth/components/LoginHeader";
import RegisterForm from "./RegisterForm";

/**
 * Full-viewport RJ Groups HRMS landing and login composition.
 */
export function RegisterLandingView() {
  return (
    <div className="relative box-border flex min-h-dvh w-full flex-col justify-center overflow-x-hidden bg-[#26180E] text-[#FAF0DC]">
      {/* Base warm mocha atmospheric gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(200,121,44,0.28)_0%,rgba(91,70,50,0.45)_38%,rgba(34,21,12,0.96)_78%)]"
      />

      {/* Diagonal warm sunlight beams echoing architectural window light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-28 right-[8%] h-[520px] w-[140px] rotate-[34deg] bg-gradient-to-b from-[#F4D9A0]/18 via-[#C8792C]/10 to-transparent blur-2xl" />
        <div className="absolute -top-10 right-[22%] h-[460px] w-[110px] rotate-[34deg] bg-gradient-to-b from-[#F4D9A0]/12 via-[#C8792C]/6 to-transparent blur-2xl" />
        <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-[#190F08]/90 via-[#3B2819]/35 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#F4D9A0]/25 to-transparent" />
      </div>

      <main className="relative z-10 box-border flex w-full flex-1 items-center px-5 py-4 sm:px-8 sm:py-5 lg:px-10 lg:py-3 xl:px-14 xl:py-4 2xl:px-20 2xl:py-6">
        <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.95fr)] lg:gap-10 xl:gap-14 2xl:gap-20">
          {/* Left Column: Corporate Header & HRMS Branding */}
          <div className="flex flex-col justify-center space-y-5 sm:space-y-6 lg:space-y-5 xl:space-y-6 2xl:space-y-8">
            <LoginHeader />
            <LoginBranding />
          </div>

          {/* Right Column: Glassmorphism Login Card */}
          <div className="flex w-full items-center justify-center lg:justify-end">
            <RegisterForm /> 
          </div>
        </div>
      </main>
    </div>
  );
}
