import "dotenv/config";
import express from "express";
import { errorHandler } from "./middleware/errorHandler";
import { healthRouter } from "./routes/health";
import { registerRouter } from "./routes/register";

const app = express();
const port = process.env.PORT ?? 3000;

app.use(express.json());
app.use(healthRouter);
app.use(registerRouter);
app.use(errorHandler);

const server = app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

function shutdown(reason: string, err: unknown): void {
  console.error(`Fatal error (${reason}):`, err);
  server.close(() => {
    process.exit(1);
  });
}

process.on("uncaughtException", (err) => shutdown("uncaughtException", err));
process.on("unhandledRejection", (reason) => shutdown("unhandledRejection", reason));

export { app };
