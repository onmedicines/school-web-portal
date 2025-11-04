import express from "express";
import "dotenv/config";
import cors from "cors";
import router from "./routes";

const app = express();

// GLOBAL MIDDLEWARES
app.use(cors()); // not configured yet, use src/config/cors.ts to configure
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/api", router);

app.listen(process.env.PORT, () =>
  console.log(`server running on port ${process.env.PORT}`)
);
