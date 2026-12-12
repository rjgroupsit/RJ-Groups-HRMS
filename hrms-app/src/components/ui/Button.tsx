import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/src/lib/utils";

type ButtonVariant = "primary" | "ghost" | "outline";
type ButtonSize = "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-[#E69A3A] via-[#C8792C] to-[#B4621A] text-[#FFFDF9] shadow-[0_10px_28px_-6px_rgba(200,121,44,0.65),inset_0_1px_0_rgba(244,217,160,0.45)] hover:from-[#F0A849] hover:via-[#D48332] hover:to-[#C06B1F] hover:shadow-[0_14px_32px_-6px_rgba(200,121,44,0.8),inset_0_1px_0_rgba(244,217,160,0.6)] active:scale-[0.99] focus-visible:ring-2 focus-visible:ring-[#F4D9A0]/75 focus-visible:ring-offset-2 focus-visible:ring-offset-[#2A1C12]",
  outline:
    "border border-[#F4D9A0]/35 bg-[#5B4632]/25 text-[#F4D9A0] hover:border-[#F4D9A0]/65 hover:bg-[#5B4632]/45 focus-visible:ring-2 focus-visible:ring-[#F4D9A0]/60",
  ghost:
    "bg-transparent text-[#F4D9A0] hover:bg-[#F4D9A0]/10 focus-visible:ring-2 focus-visible:ring-[#F4D9A0]/60",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: "h-10 sm:h-11 px-5 text-sm sm:text-[15px] rounded-xl",
  lg: "h-[48px] sm:h-[50px] xl:h-[54px] px-7 text-base sm:text-[16.5px] rounded-full",
};

/**
 * Reusable action button aligned with the RJ Groups mocha and burnt amber theme.
 */
export function Button({
  variant = "primary",
  size = "lg",
  fullWidth = false,
  className,
  type = "button",
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-semibold tracking-wide transition-all duration-200 cursor-pointer outline-none disabled:cursor-not-allowed disabled:opacity-55",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        fullWidth && "w-full",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
