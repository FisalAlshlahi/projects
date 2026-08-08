export function SectionHeading({
  kicker,
  title,
}: {
  kicker: string;
  title: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-bold uppercase tracking-widest text-accent">
        {kicker}
      </span>
      <h2 className="text-3xl font-extrabold sm:text-4xl">{title}</h2>
    </div>
  );
}
