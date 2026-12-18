import { useEffect, useMemo, useState } from "react";
import { ClaimTable } from "./components/ClaimTable";
import { SummaryCards } from "./components/SummaryCards";

export interface Claim {
  id: string;
  policyholder: string;
  type: string;
  status: string;
  amount: number;
  filedOn: string;
  priority: string;
}

const STATUSES = ["All", "In Review", "Approved", "Pending Documents", "Denied"];

/** Accessible claims dashboard: search, status filter, summary cards, data table. */
export default function App() {
  const [claims, setClaims] = useState<Claim[]>([]);
  const [status, setStatus] = useState("All");
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams({ status, q: query });
    fetch(`/api/claims?${params}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("Failed to load claims"))))
      .then((data) => setClaims(data.claims))
      .catch((e) => setError(e.message));
  }, [status, query]);

  const summary = useMemo(
    () => ({
      total: claims.length,
      inReview: claims.filter((c) => c.status === "In Review").length,
      approved: claims.filter((c) => c.status === "Approved").length,
      totalAmount: claims.reduce((s, c) => s + c.amount, 0),
    }),
    [claims]
  );

  return (
    <main>
      <h1>Policy Claims Dashboard</h1>
      <p>Sample-data demo for a finance/insurance claims workflow. No real customer data.</p>
      <SummaryCards {...summary} />
      <form role="search" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="search">Search claims</label>
        <input id="search" value={query} onChange={(e) => setQuery(e.target.value)} />
        <label htmlFor="status">Status</label>
        <select id="status" value={status} onChange={(e) => setStatus(e.target.value)}>
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </form>
      {error ? <p role="alert">{error}</p> : <ClaimTable claims={claims} />}
    </main>
  );
}
