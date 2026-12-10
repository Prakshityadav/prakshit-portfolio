// Vercel serverless function. Set GITHUB_TOKEN + GITHUB_USER in project env vars.
export default async function handler(req, res) {
  const user = process.env.GITHUB_USER || req.query.user;
  if (!process.env.GITHUB_TOKEN || !user) return res.status(500).json({ error: "Missing GITHUB_TOKEN or user" });
  const query = `{ user(login: "${String(user).replace(/[^\w-]/g, "")}") { pinnedItems(first: 6, types: REPOSITORY) { nodes { ... on Repository { name description url stargazerCount primaryLanguage { name } } } } } }`;
  try {
    const r = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `bearer ${process.env.GITHUB_TOKEN}`, "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    });
    const j = await r.json();
    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate");
    res.status(200).json(j.data.user.pinnedItems.nodes);
  } catch (e) { res.status(500).json({ error: "GitHub request failed" }); }
}
