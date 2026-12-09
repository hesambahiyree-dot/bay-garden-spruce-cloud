import { MathView } from "@/components/math-view";
import { formatDigits, type DigitStyle } from "@/lib/digits";
import { cn } from "@/lib/cn";
import { parseMath } from "@/lib/math/parse";

export function RichText({ text, digits, className }: { text: string; digits: DigitStyle; className?: string }) {
  const parts = text.split(/(`[^`]+`)/g).filter((part) => part.length > 0);
  return (
    <p className={cn("text-pretty leading-7", className)}>
      {parts.map((part, index) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
          const source = part.slice(1, -1);
          return (
            <span key={index} dir="ltr" className="mx-1 inline-block align-middle">
              <MathView row={parseMath(source)} digits={digits} />
            </span>
          );
        }
        return <span key={index}>{formatDigits(part, digits)}</span>;
      })}
    </p>
  );
}
