import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import morgan from "morgan";
import MainRouter from "./routes/index.js";
import cookieParser from "cookie-parser";

const app = express();
const corsConfig = { origin: "http://localhost:5173", credentials: true };
dotenv.config();
app.use(cookieParser());
app.use(express.json());
app.use(cors(corsConfig));
app.use(morgan());

app.get("/", (req, res) => {
  res.send("hello from backend");
});

app.use("/api", MainRouter);

mongoose.connect(process.env.MONGODBURL).then(() => {
  console.log("Database Connected");
});

app.listen(8000, () => console.log("server is running on port 8000"));
