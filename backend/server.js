import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { rateLimit } from "express-rate-limit";
import fs from "fs";
import helmet from "helmet";
import path from "path";
import { validateSecurityConfig } from "./config/security.js";
import authRoutes from "./routes/auth.js";
import resourceRoutes from "./routes/resources.js";

dotenv.config({ override: true });
validateSecurityConfig();

const app = express();
const port = process.env.PORT || 5001;
const host = process.env.HOST || "127.0.0.1";

app.set("trust proxy", 1);
app.disable("x-powered-by");
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        "default-src": ["'self'"],
        "connect-src": [
          "'self'",
          "https://api.web3forms.com",
          "https://www.google-analytics.com",
          "https://*.google-analytics.com",
        ],
        "font-src": ["'self'", "https://fonts.gstatic.com"],
        "frame-src": ["https://www.google.com"],
        "img-src": ["'self'", "data:", "https:"],
        "script-src": ["'self'", "https://www.googletagmanager.com"],
        "style-src": ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      },
    },
    crossOriginResourcePolicy: { policy: "cross-origin" },
  }),
);

const configuredOrigins = [process.env.CLIENT_URL, process.env.ALLOWED_ORIGINS]
  .filter(Boolean)
  .flatMap((value) => value.split(",").map((origin) => origin.trim()))
  .filter(Boolean);

const allowedOrigins = new Set([
  "https://moryaplushospital.com",
  "https://www.moryaplushospital.com",
  "http://127.0.0.1:5175",
  "http://localhost:5175",
  "http://127.0.0.1:5173",
  "http://localhost:5173",
  ...configuredOrigins,
]);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) {
        callback(null, true);
        return;
      }
      callback(null, false);
    },
    optionsSuccessStatus: 204,
  }),
);
app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: false, limit: "100kb" }));
app.use(
  "/uploads",
  express.static(path.resolve("backend/uploads"), {
    dotfiles: "deny",
    fallthrough: false,
    immutable: true,
    maxAge: "1y",
  }),
);

app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.use(
  "/api",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: "draft-8",
    legacyHeaders: false,
  }),
);
app.use("/api/admin", authRoutes);
app.use("/api", resourceRoutes);

const frontendPath = path.resolve("dist");
const frontendIndex = path.join(frontendPath, "index.html");
const notFoundIndex = path.join(frontendPath, "404.html");

if (fs.existsSync(frontendIndex)) {
  app.use((req, res, next) => {
    if (req.method !== "GET" || !req.accepts("html") || req.path === "/") {
      next();
      return;
    }

    const routeIndex = path.join(frontendPath, req.path.replace(/^\/+/, ""), "index.html");
    if (fs.existsSync(routeIndex)) {
      res.sendFile(routeIndex);
      return;
    }
    next();
  });
  app.use(express.static(frontendPath));
  app.use((req, res, next) => {
    if (req.method === "GET" && req.accepts("html")) {
      const publicRoutes = new Set([
        "/",
        "/about",
        "/appointment",
        "/blog",
        "/contact",
        "/departments",
        "/doctors",
        "/facilities",
        "/gallery",
        "/insurance-partners",
        "/privacy",
      ]);
      const isDynamicContentRoute = /^\/(blog|departments)\/[^/]+\/?$/.test(req.path);
      const isAdminRoute = req.path.startsWith("/morya_plus_the_admin_access_mp");
      const status =
        publicRoutes.has(req.path) || isDynamicContentRoute || isAdminRoute ? 200 : 404;

      res
        .status(status)
        .sendFile(status === 404 && fs.existsSync(notFoundIndex) ? notFoundIndex : frontendIndex);
      return;
    }
    next();
  });
}

app.use((err, _req, res, _next) => {
  console.error(err);
  const isUploadError =
    err.name === "MulterError" ||
    err.message?.startsWith("Only ") ||
    err.message?.startsWith("The uploaded");
  const status = isUploadError ? 400 : 500;
  const message = isUploadError ? err.message : "Server error";
  res.status(status).json({ message });
});

const server = app.listen(port, host, () => {
  console.log(`Morya Plus backend running on http://${host}:${port}`);
});

server.on("error", (error) => {
  console.error("Backend failed to start:", error.message);
  process.exit(1);
});
