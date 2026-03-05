import express from "express";
import dotenv from "dotenv";
import dns from "dns";
import connectDB from "./config/db.js";
import courseRoutes from "./routes/courseRoutes.js";
import cors from "cors";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

dns.setServers(["1.1.1.1", "8.8.8.8"]);

connectDB();

app.use("/courses", courseRoutes);

app.get("/", (req, res) => {
  res.status(200).send("Course Management Backend Running");
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});
