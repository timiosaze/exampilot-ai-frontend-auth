import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import morgan from "morgan";
// public
import { dirname } from "path";
import { fileURLToPath } from "url";
import path from "path";
import connectMongoDB from "./db/connectMongoDB.js";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
// import { Configuration, OpenAIApi } from "openai";   --- IGNORE ---
import cors from "cors";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const __dirname = dirname(fileURLToPath(import.meta.url)); // ESM module fix
app.use(express.static(path.resolve(__dirname, "./public"))); // Serve static files from the "public" directory

app.get("/", (req, res) => {
  res.send("Hello from the backend!");
});

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

app.post("/", (req, res) => {
  console.log(req);
  res.json({ message: "data received", data: req.body });
});

app.use("*", (req, res) => {
  res.status(404).json({ msg: "not found" });
});

app.use((err, req, res, next) => {
  const status = err.statusCode || err.status || 500;

  // If your custom errors carry an array of messages (like from express-validator),
  // send the first one as the top-level msg to match your desired shape.
  const msg = Array.isArray(err.messages)
    ? err.messages[0]
    : err.message || "Something went wrong";

  // Always return JSON — no HTML
  res.status(status).json({ msg });
});

app.listen(PORT, () => {
  connectMongoDB();
  console.log(`Server is running on http://localhost:${PORT}`);
});
