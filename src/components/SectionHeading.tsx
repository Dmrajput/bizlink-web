type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  centered?: boolean;
};

export default function SectionHeading({ eyebrow, title, subtitle, centered = false }: SectionHeadingProps) {
  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <span className="section-eyebrow">{eyebrow}</span>
      <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 text-balance sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-8 text-slate-600 sm:text-lg">{subtitle}</p>
    </div>
  );
}
