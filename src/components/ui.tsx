import { cn } from "@/lib/cn";
import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "soft" | "line" | "ghost";
};

export function Button({ variant = "primary", className, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl px-4 text-sm font-semibold transition-transform duration-150 ease-out active:not-disabled:scale-[0.96] disabled:opacity-50",
        variant === "primary" && "bg-pine text-paper",
        variant === "soft" && "bg-pine-2 text-pine",
        variant === "line" && "border border-line bg-paper-2 text-ink",
        variant === "ghost" && "bg-transparent text-ink",
        className,
      )}
      {...props}
    />
  );
}

export function Chip({
  pressed,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { pressed?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={cn(
        "min-h-11 shrink-0 rounded-full border px-3 text-sm font-medium transition-transform duration-150 active:scale-[0.96] disabled:opacity-40",
        pressed ? "border-pine bg-pine text-paper" : "border-line bg-paper-2 text-ink",
        className,
      )}
      {...props}
    />
  );
}
