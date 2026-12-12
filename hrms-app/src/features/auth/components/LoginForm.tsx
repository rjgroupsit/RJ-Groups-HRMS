"use client";

import Image from "next/image";

import { useState, type FormEvent } from "react";
import { Button } from "@/src/components/ui/Button";
import { Input } from "@/src/components/ui/Input";
import { validateEmail, validatePassword } from "@/src/lib/utils";
import { useRouter } from "next/navigation";

type FormView = "login" | "forgot-password";

interface FormErrors {
  email?: string | null;
  password?: string | null;
}

/**
 * UI-only glassmorphism login card with client-side validation and password visibility toggle.
 */
export function LoginForm() {
  const router = useRouter();

  const [view, setView] = useState<FormView>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const [recoveryEmail, setRecoveryEmail] = useState("");
  const [recoveryError, setRecoveryError] = useState<string | null>(null);
  const [recoveryNotice, setRecoveryNotice] = useState<string | null>(null);

  function handleLoginSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatusMessage(null);

    const emailError = validateEmail(email);
    const passwordError = !password
      ? "Password is required."
      : password.length < 8
        ? "Password must contain at least 8 characters."
        : null;

    if (emailError || passwordError) {
      setErrors({
        email: emailError,
        password: passwordError,
      });
      return;
    }

    setErrors({});

    // Get registered accounts
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    // Check registered email and password
    const loggedUser = users.find(
      (user: { fullName: string; email: string; password: string }) =>
        user.email.toLowerCase() === email.trim().toLowerCase() &&
        user.password === password,
    );

    // Invalid credentials
    if (!loggedUser) {
      setStatusMessage("Invalid email or password. Please register first.");
      return;
    }

    // Save logged-in user (without password)
    localStorage.setItem(
      "loggedInUser",
      JSON.stringify({
        fullName: loggedUser.fullName,
        email: loggedUser.email,
      }),
    );

    // Login successful
    router.push("/dashboard");
  }

  function handleRecoverySubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setRecoveryNotice(null);

    const emailError = validateEmail(recoveryEmail);
    if (emailError) {
      setRecoveryError(emailError);
      return;
    }

    setRecoveryError(null);
    setRecoveryNotice(
      "Password recovery UI verified. Email dispatch will be enabled once backend authentication is integrated.",
    );
  }

  function switchToForgotPassword() {
    setRecoveryEmail(email);
    setRecoveryError(null);
    setRecoveryNotice(null);
    setStatusMessage(null);
    setView("forgot-password");
  }

  function switchToLogin() {
    setErrors({});
    setStatusMessage(null);
    setView("login");
  }

  return (
    <div className="relative w-full max-w-[460px] overflow-hidden rounded-[30px] border border-[#F4D9A0]/45 bg-gradient-to-b from-[#4B3524]/78 via-[#322115]/85 to-[#22150C]/92 px-6 py-6 shadow-[0_28px_72px_-14px_rgba(0,0,0,0.78),0_0_55px_-18px_rgba(200,121,44,0.42),inset_0_1px_1px_rgba(244,217,160,0.55)] backdrop-blur-xl sm:max-w-[490px] sm:px-9 sm:py-7 lg:max-w-[510px] lg:px-10 lg:py-7 xl:max-w-[540px] xl:px-11 xl:py-8 2xl:max-w-[570px] 2xl:py-10">
      {/* Subtle top specular aura inside card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-52 w-80 -translate-x-1/2 rounded-full bg-[#F4D9A0]/12 blur-3xl"
      />

      {/* Signature warm golden bottom wave accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 430 110"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full opacity-80 xl:h-28"
      >
        <defs>
          <linearGradient
            id="rjGoldWavePrimary"
            x1="0%"
            y1="50%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#C8792C" stopOpacity="0.1" />
            <stop offset="42%" stopColor="#F4D9A0" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#C8792C" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient
            id="rjGoldWaveFill"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#C8792C" stopOpacity="0.06" />
            <stop offset="55%" stopColor="#F4D9A0" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#C8792C" stopOpacity="0.22" />
          </linearGradient>
        </defs>
        <path
          d="M0,78 C95,108 185,48 285,44 C348,41 392,26 430,8 L430,110 L0,110 Z"
          fill="url(#rjGoldWaveFill)"
        />
        <path
          d="M0,78 C95,108 185,48 285,44 C348,41 392,26 430,8"
          fill="none"
          stroke="url(#rjGoldWavePrimary)"
          strokeWidth="1.5"
        />
        <path
          d="M0,92 C110,114 210,64 315,58 C368,55 402,42 430,28"
          fill="none"
          stroke="url(#rjGoldWavePrimary)"
          strokeWidth="0.9"
          strokeOpacity="0.6"
        />
      </svg>

      <div className="relative z-10">
        <div className="mb-4 text-center sm:mb-5 lg:mb-5 xl:mb-6">
          <Image
            src="/images/logo/rj-groups-logo.png"
            alt="RJ Groups official company logo"
            width={985}
            height={1024}
            preload
            className="mx-auto mb-2.5 h-16 w-auto object-contain drop-shadow-[0_6px_18px_rgba(200,121,44,0.45)] sm:h-[72px] lg:h-[78px] xl:h-[88px] 2xl:h-[100px]"
          />

          {view === "login" ? (
            <>
              <h2 className="font-serif text-[1.75rem] font-bold leading-tight tracking-tight text-[#FFF8EE] sm:text-[2rem] lg:text-[2.1rem] xl:text-[2.3rem]">
                Welcome Back!
              </h2>
              <p className="mt-1 text-sm text-[#DFCFBA] sm:text-[15px] xl:text-base">
                Sign in to access your HRMS
              </p>
            </>
          ) : (
            <>
              <h2 className="font-serif text-[1.65rem] font-bold leading-tight tracking-tight text-[#FFF8EE] sm:text-[1.9rem] lg:text-[2rem]">
                Forgot Password
              </h2>
              <p className="mt-1 text-sm text-[#DFCFBA] sm:text-[15px]">
                Enter your work email to request access recovery
              </p>
            </>
          )}
        </div>

        {view === "login" ? (
          <form
            onSubmit={handleLoginSubmit}
            noValidate
            className="space-y-3.5 sm:space-y-4"
          >
            <Input
              id="hrms-login-email"
              name="email"
              type="email"
              label="Email Address"
              placeholder="Email Address"
              autoComplete="email"
              value={email}
              error={errors.email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (errors.email) {
                  setErrors((prev) => ({ ...prev, email: null }));
                }
                if (statusMessage) setStatusMessage(null);
              }}
              leftIcon={
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.7}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[18px] w-[18px]"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2.5" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
              }
            />

            <Input
              id="hrms-login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              label="Password"
              placeholder="Password"
              autoComplete="current-password"
              value={password}
              error={errors.password}
              onChange={(event) => {
                setPassword(event.target.value);
                if (errors.password) {
                  setErrors((prev) => ({ ...prev, password: null }));
                }
                if (statusMessage) setStatusMessage(null);
              }}
              leftIcon={
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.7}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[18px] w-[18px]"
                >
                  <rect x="4" y="11" width="16" height="10" rx="2.5" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
              }
              rightAdornment={
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#F4D9A0]/80 transition-colors hover:bg-[#F4D9A0]/12 hover:text-[#F4D9A0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4D9A0]/60 cursor-pointer"
                >
                  {showPassword ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.75}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-[18px] w-[18px]"
                      aria-hidden="true"
                    >
                      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.75}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-[18px] w-[18px]"
                      aria-hidden="true"
                    >
                      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                      <line x1="2" x2="22" y1="2" y2="22" />
                    </svg>
                  )}
                </button>
              }
            />

            <div className="flex items-center justify-between gap-3 px-1 pt-1 text-sm">
              <label
                htmlFor="hrms-remember-me"
                className="inline-flex cursor-pointer items-center gap-2.5 select-none text-[#EFE2D0]"
              >
                <span className="relative flex h-[18px] w-[18px] items-center justify-center">
                  <input
                    id="hrms-remember-me"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) => setRememberMe(event.target.checked)}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className="flex h-[18px] w-[18px] items-center justify-center rounded-[4px] border border-[#F4D9A0]/70 bg-[#2E1E13]/80 transition-colors peer-checked:border-[#C8792C] peer-checked:bg-[#C8792C] peer-focus-visible:ring-2 peer-focus-visible:ring-[#F4D9A0]/65"
                  >
                    {rememberMe ? (
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-3.5 w-3.5 text-[#FFFDF9]"
                      >
                        <path d="m3.5 8.5 3 3 6-6.5" />
                      </svg>
                    ) : null}
                  </span>
                </span>
                <span className="text-sm font-medium sm:text-[15px]">
                  Remember Me
                </span>
              </label>

              <button
                type="button"
                onClick={switchToForgotPassword}
                className="text-sm font-medium text-[#F4D9A0] transition-colors hover:text-[#FAF0DC] focus-visible:outline-none focus-visible:underline cursor-pointer sm:text-[15px]"
              >
                Forgot Password?
              </button>
            </div>

            {statusMessage ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl border border-[#F4D9A0]/35 bg-[#5B4632]/45 px-4 py-3 text-xs leading-relaxed text-[#FAF0DC]"
              >
                {statusMessage}
              </div>
            ) : null}

            <div className="pt-1">
              <Button type="submit" fullWidth size="lg">
                Sign In
              </Button>
            </div>
            <div className="flex items-center justify-center gap-2 pt-2 text-sm">
              <span className="text-[#DFCFBA]">Don't have an account?</span>
              <button
                type="button"
                onClick={() => router.push("/register")}
                className="font-semibold text-[#F4D9A0] transition-colors hover:text-white"
              >
                Register
              </button>
            </div>
          </form>
        ) : (
          <form
            onSubmit={handleRecoverySubmit}
            noValidate
            className="space-y-4"
          >
            <Input
              id="hrms-recovery-email"
              name="recoveryEmail"
              type="email"
              label="Registered Email Address"
              placeholder="Enter your email address"
              autoComplete="email"
              value={recoveryEmail}
              error={recoveryError}
              onChange={(event) => {
                setRecoveryEmail(event.target.value);
                if (recoveryError) setRecoveryError(null);
                if (recoveryNotice) setRecoveryNotice(null);
              }}
              leftIcon={
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.7}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[18px] w-[18px]"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2.5" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
              }
            />

            {recoveryNotice ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-2xl border border-[#F4D9A0]/35 bg-[#5B4632]/45 px-4 py-3 text-xs leading-relaxed text-[#FAF0DC]"
              >
                {recoveryNotice}
              </div>
            ) : null}

            <div className="space-y-2.5 pt-2">
              <Button type="submit" fullWidth size="lg">
                Continue
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="md"
                fullWidth
                onClick={switchToLogin}
              >
                Back to Sign In
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
