export function KpiCard({ title, value }: { title: string; value: string }) {
  return (
    <article className="card">
      <span>{title}</span>
      <strong>{value}</strong>
    </article>
  );
}
