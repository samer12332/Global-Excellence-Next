export const SectionHeader = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <div className="mb-8">
    <h2 className="text-2xl font-semibold sm:text-3xl">{title}</h2>
    <p className="mt-2 max-w-3xl text-muted">{subtitle}</p>
  </div>
);