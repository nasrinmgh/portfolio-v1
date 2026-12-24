import express from "express";
import { existsSync } from "node:fs";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.join(__dirname, "data");
const DIST_DIR = path.join(ROOT, "dist");
const PORT = Number(process.env.PORT) || 3000;

const app = express();
app.disable("x-powered-by");

const allowedOrigins = ["https://github.com/nasrinmgh/portfolio-v1.git"];

app.use((req, res, next) => {
  const origin = req.headers.origin;

  const isVercelPreview =
    origin &&
    /^https:\/\/nasrinmgh-github-[a-z0-9]+-elentwicklung18\.vercel\.app$/.test(
      origin,
    );
  if (allowedOrigins.includes(origin) || isVercelPreview) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }

  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});
/* ---------- Helpers ---------- */

async function readJson(file) {
  const raw = await fs.readFile(path.join(DATA_DIR, file), "utf8");
  return JSON.parse(raw);
}

/* ---------- API ---------- */

app.get("/api/site", async (_req, res, next) => {
  try {
    res.set("Cache-Control", "no-store");
    res.json(await readJson("site.json"));
  } catch (err) {
    next(err);
  }
});

app.get("/api/projects", async (_req, res, next) => {
  try {
    res.set("Cache-Control", "no-store");
    res.json(await readJson("projects.json"));
  } catch (err) {
    next(err);
  }
});

app.use("/api", (_req, res) => {
  res.status(404).json({ ok: false, error: "API route not found." });
});

/* ---------- Static frontend (production build) ---------- */

const hasBuild = existsSync(path.join(DIST_DIR, "index.html"));

if (hasBuild) {
  app.use(express.static(DIST_DIR, { index: false }));
  app.use((req, res, next) => {
    if (req.method !== "GET" && req.method !== "HEAD") return next();
    res.sendFile(path.join(DIST_DIR, "index.html"));
  });
} else {
  app.get("/", (_req, res) => {
    res
      .status(200)
      .type("text/plain")
      .send(
        'Portfolio API is running. Run "npm run dev" for the dev server, or "npm run build" then restart to serve the built site.',
      );
  });
}

/* ---------- Error handler ---------- */

app.use((err, _req, res, _next) => {
  console.error(err);
  res
    .status(500)
    .json({ ok: false, error: "Something went wrong on the server." });
});

app.listen(PORT, () => {
  console.log(`Portfolio API listening on http://localhost:${PORT}`);
  if (!hasBuild)
    console.log(
      'No production build found yet (run "npm run build" to create one).',
    );
});
