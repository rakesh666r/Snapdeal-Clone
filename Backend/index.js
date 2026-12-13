import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import morgan from "morgan";
import MainRouter from "./routes/index.js";

const app = express();
dotenv.config();
app.use(express.json());
app.use(cors());
app.use(morgan());

app.get("/", (req, res) => {
  res.send("hello from backend");
});

app.use("/api", MainRouter)

mongoose.connect(process.env.MONGODBURL).then(() => {
  console.log("Database Connected");
});

app.listen(8000, () => console.log("server is running on port 8000"));
