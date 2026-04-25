import express from "express";
import cors from "cors";
import { createProxyMiddleware } from "http-proxy-middleware";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN ?? "http://localhost:3000";
const AUTH_SERVICE_URL = process.env.AUTH_SERVICE_URL ?? "http://localhost:5000";
const ORDERS_SERVICE_URL = process.env.ORDERS_SERVICE_URL ?? "http://localhost:5001";

app.use(
  cors({
    origin: FRONTEND_ORIGIN,
    credentials: true,
  }),
);

app.use(express.json());

app.use((req, res, next) => {
  const startedAt = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - startedAt;
    console.log(
      `[GATEWAY] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${duration}ms)`,
    );
  });

  next();
});

const proxyDefaults = {
  changeOrigin: true,
  xfwd: true,
  onError(err, req, res) {
    console.error("Gateway proxy error", {
      path: req.originalUrl,
      message: err.message,
    });

    if (!res.headersSent) {
      res.status(502).json({
        message: "Bad gateway",
        service: "upstream",
      });
    }
  },
};

app.get("/health", (req, res) => {
  res.json({
    status: "API Gateway is running",
    services: {
      auth: AUTH_SERVICE_URL,
      orders: ORDERS_SERVICE_URL,
    },
  });
});

app.use(
  "/api/auth",
  createProxyMiddleware({
    ...proxyDefaults,
    target: AUTH_SERVICE_URL,
  }),
);

app.use(
  "/api/orders",
  createProxyMiddleware({
    ...proxyDefaults,
    target: ORDERS_SERVICE_URL,
  }),
);

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found in API Gateway",
  });
});

export default app;
