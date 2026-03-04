"use client";

interface MarqueeProps {
  children: React.ReactNode;
  speed?: number;
  direction?: "left" | "right";
  className?: string;
}

export function Marquee({ children, speed = 30, direction = "left", className = "" }: MarqueeProps) {
  const animationName = direction === "left" ? "marquee-left" : "marquee-right";

  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className="flex gap-8 w-max"
        style={{
          animation: `${animationName} ${speed}s linear infinite`,
        }}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
