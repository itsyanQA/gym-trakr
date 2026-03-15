import express from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import { logger } from "./lib/logger";
import { healthRouter } from "./routes/health";

export const app = express();

logger.info("Initializing middleware");
app.use(cors());
app.use(express.json());
app.use(pinoHttp({ logger }));

logger.info("Registering routes");
app.use("/api", healthRouter);

logger.info("App setup complete");
