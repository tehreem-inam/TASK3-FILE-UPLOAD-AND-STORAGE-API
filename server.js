
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import fileRoutes from './routes/fileRoutes.js'
// config db
dotenv.config();

//express setup
const app = express();
const PORT = process.env.PORT || 5000;

// Connect to database
connectDB();


// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors({ credentials: true }));
app.use(morgan("dev"));

// Route setup
app.use("/api/v1/files", fileRoutes);

// Start server
app.listen(PORT, () => console.log(` Server listening on port ${PORT}`));
