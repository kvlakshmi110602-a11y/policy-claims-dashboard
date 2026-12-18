// Zero-dependency Node.js REST API (Node built-in http module only).
// Serves sample claims data and the static demo page in /public.
const http = require("http");
const fs = require("fs");
const path = require("path");
const { sampleClaims, filterClaims, summarizeClaims, validateClaim } = require("../lib/claims");

let claims = [...sampleClaims];
let nextId = 1007;

function sendJson(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(body));
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === "/api/claims" && req.method === "GET") {
    const status = url.searchParams.get("status") || "All";
    const query = url.searchParams.get("q") || "";
    return sendJson(res, 200, { claims: filterClaims(claims, { status, query }) });
  }
  if (url.pathname === "/api/claims/summary" && req.method === "GET") {
    return sendJson(res, 200, summarizeClaims(claims));
  }
  if (url.pathname === "/api/claims" && req.method === "POST") {
    let raw = "";
    req.on("data", (chunk) => (raw += chunk));
    req.on("end", () => {
      try {
        const input = JSON.parse(raw || "{}");
        const errors = validateClaim(input);
        if (errors.length) return sendJson(res, 400, { errors });
        const claim = {
          id: `CLM-${nextId++}`,
          policyholder: input.policyholder.trim(),
          type: input.type.trim(),
          status: "In Review",
          amount: Number(input.amount),
          filedOn: new Date().toISOString().slice(0, 10),
          priority: input.priority || "Medium",
        };
        claims = [claim, ...claims];
        return sendJson(res, 201, claim);
      } catch {
        return sendJson(res, 400, { errors: ["Invalid JSON body"] });
      }
    });
    return;
  }
  const statusMatch = url.pathname.match(/^\/api\/claims\/(CLM-\d+)\/status$/);
  if (statusMatch && req.method === "PATCH") {
    let raw = "";
    req.on("data", (chunk) => (raw += chunk));
    req.on("end", () => {
      const { status } = JSON.parse(raw || "{}");
      const claim = claims.find((c) => c.id === statusMatch[1]);
      if (!claim) return sendJson(res, 404, { errors: ["Claim not found"] });
      claim.status = status;
      return sendJson(res, 200, claim);
    });
    return;
  }
  if (url.pathname === "/" || url.pathname === "/index.html") {
    const file = path.join(__dirname, "..", "public", "index.html");
    res.writeHead(200, { "Content-Type": "text/html" });
    return res.end(fs.readFileSync(file));
  }
  return sendJson(res, 404, { errors: ["Not found"] });
});

if (require.main === module) {
  const port = process.env.PORT || 3001;
  server.listen(port, () => console.log(`Policy Claims Dashboard API: http://localhost:${port}`));
}
module.exports = server;
