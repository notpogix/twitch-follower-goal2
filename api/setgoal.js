export default async function handler(req, res) {
  const { value } = req.query;

  if (!value) {
    return res.status(400).json({ error: "Missing 'value' query param" });
  }

  const num = parseInt(value, 10);
  if (Number.isNaN(num) || num <= 0) {
    return res.status(400).json({ error: "Goal must be a positive integer" });
  }

  global.GOAL = num;

  return res.status(200).json({ success: true, goal: num });
}
