import { Router } from "express";

interface HealthResponse {
  status: string;
}

export const healthRouter = Router();

healthRouter.get("/health", (_req, res) => {
  const body: HealthResponse = { status: "ok" };
  res.json(body);
});
