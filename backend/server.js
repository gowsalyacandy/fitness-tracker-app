import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoutes.js";
import workoutRoutes from "./routes/workoutRoutes.js";
import dietRoutes from "./routes/dietRoutes.js";
import transformationRoutes from './routes/transformationRoutes.js';

dotenv.config();
const app = express();
// MongoDB
mongoose.connect("mongodb+srv://mongouser:gows123@cluster0.mjsb7rs.mongodb.net/FINESSTRACKAPP")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// CORS (keep your original code)
app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (origin.startsWith("http://localhost")) return callback(null, true);
    if (origin === "https://fitnesstrackapp-frontend.onrender.com") return callback(null, true);
    callback(new Error("CORS blocked"));
  },
  credentials: true
}));

// JSON
app.use(express.json());

// 🔥 Routes
app.use("/api/auth", authRoutes);       // original
app.use("/api/workouts", workoutRoutes); // NEW
app.use("/api/diet", dietRoutes);
app.use("/api/transformations", transformationRoutes);        // NEW

// Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
