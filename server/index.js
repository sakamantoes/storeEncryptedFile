import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

app.get("/", async (req, res) => {
  res.send("testing nyecloud server here");
});

app.listen(PORT, () => {
  console.log(`server is running at port http://localhost:${PORT}`);
});
