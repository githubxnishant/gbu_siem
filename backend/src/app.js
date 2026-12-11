import "dotenv/config";
import express from "express";
import { db } from "./config/db.js";
import { sql } from "drizzle-orm";
import cors from "cors";

import applicationRoutes from "./routes/application.route.js";
const app = express();

app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));

app.use("/api/applications", applicationRoutes);

app.get("/test-db", async (req, res) => {
    try {
        const result = await db.execute(sql`SELECT NOW()`);
        res.json({
            success: true,
            message: "PostgreSQL connected successfully!",
            time: result.rows[0].now,
        });

    } catch (error) {
        console.error("Database error:", error);
        res.status(500).json({
            success: false,
            message: "Database connection failed",
            error: error.message,
        });
    }
});

app.get("/", (req, res) => {
    res.json({ message: "Backend is running!" });
});

export default app;