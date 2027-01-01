import Fastify from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";

const app = Fastify({
  logger: true,
});

await app.register(helmet);

await app.register(cors, {
  origin: [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
  ],
});

app.get("/health", async () => {
  return {
    status: "ok",
    service: "api",
  };
});

const port = Number(process.env.PORT ?? 3001);
const host = process.env.HOST ?? "127.0.0.1";

try {
  await app.listen({ port, host });
} catch (error) {
  app.log.error(error);
  process.exit(1);
}