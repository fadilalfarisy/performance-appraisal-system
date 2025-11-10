import express, { Request, Response } from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import { errorHandling } from "./middleware/error";
import router from "./routes/api";
import {
  initContract,
  initCriteria,
  initDB,
  initEmployee,
  initPerformance,
  iniUser,
} from "./config/seeder";
import { testDatabaseConnection } from "./config/database";

dotenv.config();

const app = express();
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: process.env.FE_ORIGIN, credentials: true }));

app.use("/api", router);
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({ message: "hello" });
});

app.use(errorHandling);

app.get("*", (req: Request, res: Response) => {
  res.status(404).json({ message: "Path not found" });
});

startServer();

async function startServer() {
  try {
    await testDatabaseConnection();
    await initDB();
    await iniUser();
    await initEmployee();
    await initContract();
    await initCriteria();
    await initPerformance();

    app.listen(process.env.PORT, () => {
      console.log(
        `Server running on http://${process.env.HOST}:${process.env.PORT}`
      );
    });
  } catch (error) {
    console.log(error);
    console.log("Server failed to running");
  }
}
