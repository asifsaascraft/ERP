import dotenv from "dotenv";
dotenv.config();

import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import compression from "compression";
import rateLimit from "express-rate-limit";
import connectDB from "./config/db.js";

import adminRoutes from "./routes/adminRoutes.js";
import userAuthRoutes from "./routes/userAuthRoutes.js";
import branchRoutes from "./routes/branchRoutes.js";
import customerRoutes from "./routes/customerRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();

/* ================= CORS ================= */

const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:3001",
  process.env.FRONTEND_URL,
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

/* ================= Security & Performance ================= */

app.use(helmet());
app.use(compression());
app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));

/* ================= Rate Limiting ================= */

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
});

app.use(limiter);

/* ================= Health ================= */

app.get("/", (req, res) => {
  res.send("RetailCraft Backend 🚀 Optimized Version");
});

/* ================= Routes ================= */

app.use("/api/admin", adminRoutes);
app.use("/api/users", userAuthRoutes);
app.use("/api/branches", branchRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/products", productRoutes);
app.use("/api", userRoutes);

/* ================= Start ================= */

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, "0.0.0.0", () =>
      console.log(`Server running on port ${PORT}`)
    );
  } catch (error) {
    console.error("Server start failed:", error);
    process.exit(1);
  }
};

startServer();
