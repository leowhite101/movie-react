export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const search = req.query.s;
  const apiKey = process.env.OMDB_API_KEY;

  if (typeof search !== "string" || !search.trim()) {
    return res.status(400).json({ error: "Search term is required" });
  }

  if (!apiKey) {
    return res.status(500).json({ error: "API key is missing" });
  }

  try {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(search.trim())}`
    );

    if (!response.ok) {
      throw new Error("API request failed");
    }

    const data = await response.json();
    return res.status(200).json(data);
  } catch {
    return res.status(502).json({ error: "Unable to fetch movies" });
  }
}