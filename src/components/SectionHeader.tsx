interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  lede?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  lede,
}: SectionHeaderProps) {
  return (
    <div className="mb-16">
      <p className="text-accent text-xs font-semibold tracking-[0.2em] uppercase mb-5">
        {eyebrow}
      </p>
      <h2
        className="text-[clamp(36px,5vw,64px)] font-semibold tracking-tight leading-[1.05] text-foreground"
        style={{ marginBottom: lede ? "1rem" : 0 }}
      >
        {title}
      </h2>
      {lede && (
        <p className="text-xl text-muted max-w-2xl leading-relaxed mt-4">
          {lede}
        </p>
      )}
    </div>
  );
}
