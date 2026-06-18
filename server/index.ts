import express from "express";

export function createServer() {
  const app = express();

  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      app: "AI SaaS Opportunity Hunter",
      mode: process.env.NODE_ENV ?? "development",
    });
  });

  return app;
}
