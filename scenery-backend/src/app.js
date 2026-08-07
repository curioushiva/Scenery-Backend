import "./config/env.js";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import proxyRouter from "./routes/proxy.js";

const app = express();
app.set("trust proxy", true);

/* Security headers */
app.use(
  helmet({
    crossOriginResourcePolicy: false,
  })
);

/* Allow frontend requests */
/* Trailing slashes never appear in the browser's Origin header, so strip them */
app.use(
  cors({
    origin: process.env.FRONTEND_URL?.replace(/\/+$/, ""),
  })
);

/* Request logger */
app.use(morgan("dev"));

/* Parse JSON body */
app.use(express.json());

/* Prevent request abuse */
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5000,
  })
);

/* Health check */
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Scenery's Backend",
  });
});

/* API routes */
app.use("/api/scenery", proxyRouter);

export default app;