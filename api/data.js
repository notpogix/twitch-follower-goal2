export default async function handler(req, res) {
  const clientId = process.env.TWITCH_CLIENT_ID;
  const token = process.env.TWITCH_APP_TOKEN;
  const userId = process.env.TWITCH_USER_ID;

  if (!clientId || !token || !userId) {
    return res.status(500).json({ error: "Missing Twitch env vars" });
  }

  const r = await fetch(`https://api.twitch.tv/helix/channels/followers?broadcaster_id=${userId}`, {
    headers: {
      "Client-ID": clientId,
      "Authorization": `Bearer ${token}`
    }
  });

  if (!r.ok) {
    const text = await r.text();
    return res.status(500).json({ error: "Twitch API error", details: text });
  }

  const json = await r.json();
  const followers = json.total ?? 0;

  const goal = global.GOAL ?? 100;
  return res.status(200).json({ followers, goal });
}
