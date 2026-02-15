import http from "http";
import app from "./app";
import { initSocket } from "./config/socket";
import { env } from "./config/env";
import { logger } from "./libs/logger";

const server = http.createServer(app);

// socket attach
initSocket(server);

server.listen(env.PORT, () => {
  logger.info(`Server running on port ${env.PORT}`);
});

// graceful shutdown
process.on("SIGTERM", () => {
  logger.info("SIGTERM received");
  server.close(() => {
    process.exit(0);
  });
});
