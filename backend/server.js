import express from "express";
import cors from "cors";
import taskRoutes from "./routes/taskRoutes.js";
import db from "./config/db.js";


db();

const app = express();


app.use(cors({
  origin: "http://localhost:5173", // allow your frontend
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
}));

app.use(express.json());

app.use(taskRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
