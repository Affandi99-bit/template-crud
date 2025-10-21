import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import cors from "cors";
import productRoute from "./routes/productRoute.js";

const app = express();

const PORT = process.env.PORT || 5000;
const MONGOURL =
  process.env.MONGOURI ||
  "mongodb+srv://affandiblck:cihuy999@edublack.kmnihc2.mongodb.net/";

// Middleware
app.use(
  cors({
    origin: ["http://localhost:5173"],
  })
);

app.use(bodyParser.json({ limit: "100mb" }));
app.use(bodyParser.urlencoded({ limit: "100mb", extended: true }));

// Routes
app.use("/api/products", productRoute);

// Database Connection
mongoose
  .connect(MONGOURL)
  .then(() => {
    console.log("Database connected successfully.");
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Database connection error:", error);
  });
