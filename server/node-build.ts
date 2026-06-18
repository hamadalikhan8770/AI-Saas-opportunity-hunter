import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "./index";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const spaDir = path.resolve(rootDir, "spa");

const app = createServer();

app.use(express.static(spaDir));

app.get("/", (_req, res) => {
  res.sendFile(path.join(spaDir, "index.html"));
});

const port = Number(process.env.PORT ?? 3031);
app.listen(port, "127.0.0.1", () => {
  console.log(`AI SaaS Opportunity Hunter listening on http://127.0.0.1:${port}`);
});
