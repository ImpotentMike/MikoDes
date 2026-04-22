type Kind = "principle" | "example" | "pitfall";

interface CalloutProps {
  kind: Kind;
  children: React.ReactNode;
}

const CONFIG: Record<Kind, { label: string; border: string; labelColor: string }> = {
  principle: {
    label: "Principle",
    border: "border-accent",
    labelColor: "text-accent",
  },
  example: {
    label: "Example",
    border: "border-accent/40",
    labelColor: "text-accent/70",
  },
  pitfall: {
    label: "Pitfall",
    border: "border-muted/50",
    labelColor: "text-muted",
  },
};

export default function Callout({ kind, children }: CalloutProps) {
  const { label, border, labelColor } = CONFIG[kind];

  return (
    <aside
      className={`border-l-4 ${border} bg-surface-elevated px-6 py-5 my-8 rounded-r-md`}
    >
      <p
        className={`text-[10px] font-semibold tracking-[0.18em] uppercase mb-3 ${labelColor}`}
      >
        {label}
      </p>
      <div className="text-muted-2 text-base leading-relaxed">{children}</div>
    </aside>
  );
}
