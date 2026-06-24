import "./config/env.js";
console.log(process.env.FRONTEND_URL);
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import proxyRouter from "./routes/proxy.js";

const app = express();

/* Security headers */
app.use(
  helmet({
    crossOriginResourcePolicy: false,
  })
);

/* Allow frontend requests */
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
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