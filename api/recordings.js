// Vercel serverless function: GET /api/recordings?query=...
// Keeps the xeno-canto API key on the server (set XC_KEY in Vercel > Settings > Environment Variables).
module.exports = async (req, res) => {
  const query = (req.query && req.query.query) || "grp:birds q:A";
  if (!process.env.XC_KEY) {
    res.status(500).json({ error: "XC_KEY is not set" });
    return;
  }
  const api =
    "https://xeno-canto.org/api/3/recordings?query=" + encodeURIComponent(query) +
    "&per_page=100&key=" + encodeURIComponent(process.env.XC_KEY);
  let r;
  try {
    r = await fetch(api, { headers: { "User-Agent": "bird-radio/1.0 (bird-radio.flmno.com)" } });
  } catch (e) {
    res.status(502).json({ error: "xeno-canto unreachable" });
    return;
  }
  if (!r.ok) {
    res.status(502).json({ error: "xeno-canto " + r.status });
    return;
  }
  const d = await r.json();
  const recordings = (d.recordings || []).map((x) => ({
    id: x.id, en: x.en, gen: x.gen, sp: x.sp, rec: x.rec, cnt: x.cnt, loc: x.loc,
    file: x.file, sono: (x.sono && (x.sono.med || x.sono.small)) || "", lic: x.lic,
  }));
  res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
  res.status(200).json({ recordings });
};
