import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

app.get("/quota", async (req, res) => {
  const key = req.headers.authorization?.replace("Bearer ", "");
  if (!key) return res.status(400).json({ error: "Missing API key" });

  try {
    const r = await fetch("https://api.openai.com/dashboard/billing/credit_grants", {
      headers: { Authorization: "Bearer " + key },
    });
    const data = await r.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(3000, () => console.log("Proxy running on port 3000"));
