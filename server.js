import express from "express";
import "dotenv/config";
import connectDB from "./config/database.js";
import authRoutes from "./route/authenticator.js";
import adminRoutes from "./route/admin.js";
import employeeRoutes from "./route/employeeRoute.js";

const ClaudeIntegration = express();
const PORT = process.env.PORT || 3000;

// Middleware to read JSON request bodies
ClaudeIntegration.use(express.json());

// Authentication routes will go here
ClaudeIntegration.use("/api/auth", authRoutes);
//register these routes
ClaudeIntegration.use("/api/auth", authRoutes);
ClaudeIntegration.use("/api/admin", adminRoutes);
ClaudeIntegration.use("/api/employee", employeeRoutes);
//startServer
const startServer = async () => {

    try {
        await connectDB();

        ClaudeIntegration.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
  };

  // Basic health check
ClaudeIntegration.get("/", (req, res) => {
  res.status(200).json({
    message: "Optical Solutions API Gateway is running",
    status: "healthy"
  });
});
// app.use("/api/auth", authRoutes);
if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured.");
}

startServer();