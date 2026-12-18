interface Props {
  total: number;
  inReview: number;
  approved: number;
  totalAmount: number;
}

export function SummaryCards({ total, inReview, approved, totalAmount }: Props) {
  const cards = [
    ["Total claims", total],
    ["In review", inReview],
    ["Approved", approved],
    ["Total amount", `$${totalAmount.toLocaleString()}`],
  ] as const;
  return (
    <section aria-label="Claims summary">
      {cards.map(([label, value]) => (
        <article key={label}>
          <h2>{label}</h2>
          <p>{value}</p>
        </article>
      ))}
    </section>
  );
}
