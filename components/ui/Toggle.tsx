"use client";

interface ToggleProps {
  options: [string, string];
  value: number;
  onChange: (index: number) => void;
}

export function Toggle({ options, value, onChange }: ToggleProps) {
  return (
    <div className="inline-flex bg-neutral-200 rounded-full p-1">
      {options.map((option, i) => (
        <button
          key={option}
          onClick={() => onChange(i)}
          className={`px-6 py-2 rounded-full text-sm transition-all ${
            value === i ? "bg-black text-white" : "text-neutral-600 hover:text-black"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
