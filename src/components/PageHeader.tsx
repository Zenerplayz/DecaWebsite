interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="bg-pine-900 text-white border-b border-gold-500/40">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p className="font-mono-label text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
          {eyebrow}
        </p>
        <h1 className="mt-2 font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-white">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-stone-100/85">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
