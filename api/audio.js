// Vercel serverless function: GET /api/audio?id=12345
// Passes a single xeno-canto recording through this site so the page can analyse and level it
// (xeno-canto's own audio files can't be read directly from another website).
module.exports = async (req, res) => {
  const id = String((req.query && req.query.id) || "");
  if (!/^\d{1,9}$/.test(id)) {
    res.status(400).json({ error: "bad id" });
    return;
  }
  const url = "https://xeno-canto.org/" + id + "/download";
  let r;
  try {
    r = await fetch(url, {
      redirect: "follow",
      headers: { "User-Agent": "bird-radio/1.0 (bird-radio.flmno.com)" },
    });
  } catch (e) {
    res.status(502).json({ error: "xeno-canto unreachable" });
    return;
  }
  if (!r.ok) {
    res.status(502).json({ error: "xeno-canto " + r.status });
    return;
  }
  const buf = Buffer.from(await r.arrayBuffer());
  if (buf.length > 4200000) {
    res.status(413).json({ error: "recording too large" });
    return;
  }
  res.setHeader("Content-Type", r.headers.get("content-type") || "audio/mpeg");
  res.setHeader("Cache-Control", "public, s-maxage=604800, max-age=86400");
  res.status(200).send(buf);
};
