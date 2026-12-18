// Sample-data claim logic shared by the Node.js REST API and tests.
// All records are fictional sample data for learning/demo purposes.

const sampleClaims = [
  { id: "CLM-1001", policyholder: "Sample Customer A", type: "Life", status: "In Review", amount: 12500, filedOn: "2026-12-01", priority: "High" },
  { id: "CLM-1002", policyholder: "Sample Customer B", type: "Disability", status: "Approved", amount: 4200, filedOn: "2026-11-24", priority: "Medium" },
  { id: "CLM-1003", policyholder: "Sample Customer C", type: "Annuity", status: "Pending Documents", amount: 9800, filedOn: "2026-12-05", priority: "High" },
  { id: "CLM-1004", policyholder: "Sample Customer D", type: "Life", status: "Approved", amount: 25000, filedOn: "2026-11-18", priority: "Low" },
  { id: "CLM-1005", policyholder: "Sample Customer E", type: "Long-Term Care", status: "In Review", amount: 7600, filedOn: "2026-12-08", priority: "Medium" },
  { id: "CLM-1006", policyholder: "Sample Customer F", type: "Disability", status: "Denied", amount: 3100, filedOn: "2026-11-30", priority: "Low" },
];

function filterClaims(claims, { status = "All", query = "" } = {}) {
  const q = query.trim().toLowerCase();
  return claims.filter((c) => {
    const matchesStatus = status === "All" || c.status === status;
    const matchesQuery =
      !q ||
      c.id.toLowerCase().includes(q) ||
      c.policyholder.toLowerCase().includes(q) ||
      c.type.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });
}

function summarizeClaims(claims) {
  return {
    total: claims.length,
    inReview: claims.filter((c) => c.status === "In Review").length,
    approved: claims.filter((c) => c.status === "Approved").length,
    pendingDocuments: claims.filter((c) => c.status === "Pending Documents").length,
    totalAmount: claims.reduce((sum, c) => sum + c.amount, 0),
  };
}

function validateClaim(input) {
  const errors = [];
  if (!input.policyholder?.trim()) errors.push("policyholder is required");
  if (!input.type?.trim()) errors.push("type is required");
  if (!(Number(input.amount) > 0)) errors.push("amount must be greater than 0");
  return errors;
}

module.exports = { sampleClaims, filterClaims, summarizeClaims, validateClaim };
