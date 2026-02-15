import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import rateLimit from "express-rate-limit";
import pinoHttp from "pino-http";
import { logger } from "./libs/logger";
import routes from "./routes";
import { errorMiddleware } from "./middleware/error.middleware";
const app = express();

// security
app.use(helmet());

// cors
app.use(cors());

// gzip
app.use(compression());

// json
app.use(express.json({ limit: "1mb" }));

// logging
app.use(pinoHttp({ logger }));

// rate limit
app.use(
    rateLimit({
        windowMs: 60 * 1000,
        max: 120,
    })
);

//error handling
app.use(errorMiddleware);

// health
app.get("/health", (_, res) => {
    res.json({ status: "ok" });
});

app.use("/api", routes);

export default app;
