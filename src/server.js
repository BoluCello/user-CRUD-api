import express from "express";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";

import userRoutes from "./routes/userRoutes.js";
export const app = express();

dotenv.config();

app.use(express.json());

app.use("/api", userRoutes);

// dotenv.config()

const PORT = process.env.PORT || 2554;


connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server started on Port ${PORT}`);
  });
});
