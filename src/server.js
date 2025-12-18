import express from "express";
import dotenv from "dotenv";

import { initDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";
import transactionsRoute from "./routes/transactionsRoute.js";
import job from "./config/cron.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

/* =======================
   MIDDLEWARES
======================= */

// parse JSON body (OBAVEZNO za POST)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// rate limiting
app.use(rateLimiter);

// global request logger (debug)
app.use((req, res, next) => {
  console.log("INCOMING:", req.method, req.url);
  next();
});

/* =======================
   ROUTES
======================= */

// health check (Render koristi ovo)
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// transactions API
app.use("/api/transactions", transactionsRoute);

/* =======================
   START CRON (production)
======================= */

if (process.env.NODE_ENV === "production") {
  job.start();
}

/* =======================
   START SERVER
======================= */

initDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`✅ Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Failed to initialize DB:", err);
    process.exit(1);
  });
