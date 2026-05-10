import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import recipeRoutes from "./routes/recipeRoutes.js";
console.log(process.env.MONGO_URI);
const app = express();

app.use(cors());
app.use(express.json());
app.use("/recipes", recipeRoutes);
app.get("/", (req, res) => {
  res.send("API Running");
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});