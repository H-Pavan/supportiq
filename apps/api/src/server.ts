import "dotenv/config";
import Fastify from "fastify";
import pg from "pg";

const app = Fastify({ logger: true });
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

app.get("/health", async () => {
  const { rows } = await pool.query(
    "SELECT extversion FROM pg_extension WHERE extname = 'vector'",
  );
  return { status: "ok", pgvector: rows[0]?.extversion ?? "not installed" };
});

await app.listen({ port: 3000 });
