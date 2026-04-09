import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API работает");
});

app.post("/api/city", async (req, res) => {
  const { query } = req.body;

  try {
    const response = await fetch("https://suggestions.dadata.ru/suggestions/api/4_1/rs/suggest/address", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Token ${process.env.DADATA_TOKEN}`
      },
      body: JSON.stringify({ query })
    });

    const data = await response.json();
    const s = data.suggestions?.[0];

    res.json({
      city: s?.data?.city,
      district: s?.data?.federal_district
    });

  } catch (e) {
    res.json({ error: "Ошибка API" });
  }
});

app.listen(3000, () => {
  console.log("Server running");
});
