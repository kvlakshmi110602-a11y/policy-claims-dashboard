import type { Claim } from "../App";

/** WCAG-friendly table: caption, scoped headers, status text (not color-only). */
export function ClaimTable({ claims }: { claims: Claim[] }) {
  if (!claims.length) return <p>No claims match your search.</p>;
  return (
    <table>
      <caption>Insurance claims (sample data)</caption>
      <thead>
        <tr>
          {["Claim ID", "Policyholder", "Type", "Status", "Amount", "Filed", "Priority"].map((h) => (
            <th key={h} scope="col">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {claims.map((c) => (
          <tr key={c.id}>
            <th scope="row">{c.id}</th>
            <td>{c.policyholder}</td>
            <td>{c.type}</td>
            <td>{c.status}</td>
            <td>${c.amount.toLocaleString()}</td>
            <td>{c.filedOn}</td>
            <td>{c.priority}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
