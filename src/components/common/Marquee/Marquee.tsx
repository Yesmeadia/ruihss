import { cn } from "@/lib/utils";
import "./Marquee.scss";

interface MarqueeProps {
  items: string[];
  theme?: "light" | "dark";
  className?: string;
}

export function Marquee({ items, theme = "dark", className }: MarqueeProps) {
  const repeated = [...items, ...items];

  return (
    <div
      className={cn("marquee", `marquee--${theme}`, className)}
      aria-label="Institutional pillars"
    >
      <div className="marquee__track">
        {repeated.map((item, idx) => (
          <span key={`${item}-${idx}`} className="marquee__item">
            <span className="marquee__dot" aria-hidden="true" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
