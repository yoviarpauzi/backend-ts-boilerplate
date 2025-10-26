import express from "express";
import cors, { CorsOptions } from "cors";
import { APP_CLIENT_URL } from "../utils/environments";

const app = express();

const corsOptions: CorsOptions = {
  origin: APP_CLIENT_URL,
};

app.use(cors(corsOptions));

export default app;
