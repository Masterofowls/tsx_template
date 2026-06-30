import express from "express";
import xss from "xss";

export const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.post("/sanitize", (req, res) => {
  const raw = typeof req.body?.value === "string" ? req.body.value : "";
  res.json({ sanitized: xss(raw) });
});
