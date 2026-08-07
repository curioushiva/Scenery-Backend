import http from "http";
import https from "https";
import express from "express";
import axios from "axios";

const router = express.Router();

/* Axios client */
const client = axios.create({
  timeout: 10000,
  httpAgent: new http.Agent({
    keepAlive: false,
  }),
  httpsAgent: new https.Agent({
    keepAlive: false,
  }),
});

/* Groq proxy */
router.all("/ai/*path", async (req, res) => {
  try {
    const path = req.params.path.join("/");

    const response = await client({
      method: req.method,
      url: `https://api.groq.com/openai/v1/${path}`,
      params: req.query,
      data: req.body,
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      validateStatus: () => true,
    });

    res.status(response.status).json(response.data);
  } catch (error) {
    console.error(error.response?.data || error.message);

    res.status(500).json({
      message: "Groq proxy failed",
    });
  }
});


/* IPInfo proxy */
router.get("/ipinfo", async (req, res) => {
  try {
    const clientIP =
      req.headers["x-forwarded-for"]?.split(",")[0]?.trim() ||
      req.ip;

    const response = await client({
      method: "GET",
      url: `https://ipinfo.io/${clientIP}/json`,
      headers: {
        Authorization: `Bearer ${process.env.IPINFO_AUTH_TOKEN}`,
        Accept: "application/json",
      },
      validateStatus: () => true,
    });

    res.status(response.status).json(response.data);
  } catch (error) {
    console.error(error.response?.data || error.message);

    res.status(500).json({
      message: "IPInfo proxy failed",
    });
  }
});

/* TMDB image proxy */
router.get("/media/image/*path", async (req, res) => {
  try {
    const path = req.params.path.join("/");

    const response = await client({
      method: "GET",
      url: `${process.env.TMDB_IMAGE_BASE_URL}/${path}`,
      responseType: "stream",
      validateStatus: () => true,
    });

    res.status(response.status);

    if (response.headers["content-type"]) {
      res.setHeader("Content-Type", response.headers["content-type"]);
    }

    res.setHeader("Cache-Control", "public, max-age=31536000, immutable");

    response.data.pipe(res);
  } catch (error) {
    console.error(error.response?.data || error.message);

    res.status(500).json({
      message: "Image proxy failed",
    });
  }
});

/* TMDB media proxy */
router.all("/media/*path", async (req, res) => {
  try {
    const path = req.params.path.join("/");

    const response = await client({
      method: req.method,
      url: `${process.env.TMDB_BASE_URL}/${path}`,
      params: req.query,
      data: req.body,
      headers: {
        Authorization: `Bearer ${process.env.TMDB_AUTH_TOKEN}`,
        Accept: "application/json",
      },
      validateStatus: () => true,
    });

    res.status(response.status).json(response.data);
  } catch (error) {
    console.error(error.response?.data || error.message);

    res.status(500).json({
      message: "Proxy request failed",
    });
  }
});

export default router;
