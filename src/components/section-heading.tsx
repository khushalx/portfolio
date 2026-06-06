type SectionHeadingProps = {
  label: string;
  title: string;
};

export function SectionHeading({ label, title }: SectionHeadingProps) {
  return (
    <div className="max-w-md">
      <p className="section-label text-[#8bf8d2]">{label}</p>
      <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] text-zinc-100 sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}
