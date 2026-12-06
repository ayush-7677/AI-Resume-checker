import app from "./app.js";
import { connectDB, disconnectDB } from "./config/db.js";
import { env } from "./config/env.js";

let server;

async function start() {
  await connectDB();
  server = app.listen(env.PORT, () => {
    console.log(`[api] AI Resume Roaster listening on http://localhost:${env.PORT}`);
    console.log(`[api] CORS origin: ${env.CLIENT_URL}`);
  });
}

async function shutdown(signal) {
  console.log(`\n[api] ${signal} received, shutting down...`);
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  await disconnectDB();
  process.exit(0);
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

start().catch((error) => {
  console.error("[api] Failed to start:", error);
  process.exit(1);
});
