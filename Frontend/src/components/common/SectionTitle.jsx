function SectionTitle({ eyebrow, title, description, centered = false }) {
  return (
    <div
      className={`max-w-2xl space-y-3 ${centered ? "mx-auto text-center" : ""}`}
    >
      {eyebrow && (
        <p className="text-sm font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          {eyebrow}
        </p>
      )}

      <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl lg:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;
