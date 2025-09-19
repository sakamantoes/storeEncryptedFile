import express from "express";
import dotenv from "dotenv";
dotenv.config();
import sequelize from "./src/config/db_config.js";
import authRouter from "./src/router/authRoute.js";
// import Filerouter from "./src/router/fileRoute.js";
import path from "path";
import { User } from "./src/model/userModel.js";
import { File } from "./src/model/fileModel.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRouter);
// app.use("/api/files", Filerouter);

async function start() {
  await sequelize.authenticate();
  await sequelize.sync({ alter: true });
  const PORT = process.env.PORT || 8000;
  app.listen(PORT, () => {
    console.log(`server is running at port http://localhost:${PORT}`);
  });
}

start();
