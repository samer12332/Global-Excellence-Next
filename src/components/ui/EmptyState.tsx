export const EmptyState = ({ title, message }: { title: string; message: string }) => (
  <div className="rounded-2xl border border-dashed border-white/20 bg-white/5 p-10 text-center">
    <h3 className="text-xl font-medium">{title}</h3>
    <p className="mt-2 text-muted">{message}</p>
  </div>
);