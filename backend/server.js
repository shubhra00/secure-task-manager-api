import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import swaggerUi from "swagger-ui-express";
import swaggerDocs from "./swagger.js";
import authRoutes from "./routes/auth.js";
import taskRoutes from "./routes/task.js";
import { errorHandler } from "./utils/errorHandler.js";

dotenv.config();
const app = express();

// Security middleware
app.use(helmet());

// Swagger docs - mounted BEFORE rate limiter to exempt from limits
app.use("/api-docs", swaggerUi.serve);
app.get("/api-docs", swaggerUi.setup(swaggerDocs));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 mins
max: 10000
});
app.use(limiter);

// Body parser
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));

// CORS
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

// API routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);

// Health check
app.get("/health", (req, res) => res.status(200).json({ status: "OK" }));

// Global error handler
app.use(errorHandler);

// MongoDB connect
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ DB connected"))
  .catch(err => console.error("❌ DB connection error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

