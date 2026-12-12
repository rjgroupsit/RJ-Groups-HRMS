import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/src/lib/utils";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string | null;
  leftIcon?: ReactNode;
  rightAdornment?: ReactNode;
}

/**
 * Reusable glass-styled form input with icon slots and inline validation feedback.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    id,
    label,
    error,
    leftIcon,
    rightAdornment,
    className,
    "aria-invalid": ariaInvalid,
    ...props
  },
  ref
) {
  const hasError = Boolean(error);
  const errorId = id ? `${id}-error` : undefined;

  return (
    <div className="w-full space-y-1">
      {label ? (
        <label
          htmlFor={id}
          className="sr-only"
        >
          {label}
        </label>
      ) : null}

      <div
        className={cn(
          "group relative flex h-[46px] sm:h-[50px] xl:h-[54px] w-full items-center rounded-full border bg-[#362417]/55 backdrop-blur-md transition-all duration-200",
          hasError
            ? "border-[#E8925A] shadow-[0_0_0_2px_rgba(200,121,44,0.28)]"
            : "border-[#F4D9A0]/28 hover:border-[#F4D9A0]/45 focus-within:border-[#F4D9A0]/75 focus-within:bg-[#3F2A1B]/75 focus-within:shadow-[0_0_0_3px_rgba(244,217,160,0.14)]"
        )}
      >
        {leftIcon ? (
          <span
            aria-hidden="true"
            className="pointer-events-none flex items-center pl-4 sm:pl-5 pr-2.5 sm:pr-3 text-[#F4D9A0]/80 transition-colors group-focus-within:text-[#F4D9A0]"
          >
            {leftIcon}
          </span>
        ) : null}

        <input
          ref={ref}
          id={id}
          aria-invalid={ariaInvalid ?? hasError}
          aria-describedby={hasError && errorId ? errorId : undefined}
          className={cn(
            "h-full w-full bg-transparent text-[15px] sm:text-base text-[#FFF8EE] placeholder:text-[#DFD0BC]/75 outline-none",
            !leftIcon && "pl-5",
            rightAdornment ? "pr-2" : "pr-5",
            className
          )}
          {...props}
        />

        {rightAdornment ? (
          <div className="flex items-center pr-3">{rightAdornment}</div>
        ) : null}
      </div>

      {hasError ? (
        <p
          id={errorId}
          role="alert"
          className="pl-3 text-[11.5px] font-medium leading-tight text-[#F4B97B]"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
});
