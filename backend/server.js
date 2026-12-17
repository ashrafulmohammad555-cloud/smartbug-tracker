import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import bugRoutes from "./routes/bugRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

const app = express();
app.use(cors());
app.use(express.json());
await connectDB();
app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/bugs", bugRoutes);
app.use(notFound);
app.use(errorHandler);

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server listening on port ${port}`));
