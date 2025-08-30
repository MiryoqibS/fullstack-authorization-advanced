import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import { userRouter } from "../routes/user.routes.js";
import { errorHandlerMiddleware } from "../middlewares/errorHandler.middleware.js";
import { requestsLoggerMiddleware } from "../middlewares/requestsLogger.middleware.js";
import { ENV } from "./env.js";

export const app = express();

// == Middlewares ==
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: ENV.CLIENT_URL,
    credentials: true,
}));

app.use(requestsLoggerMiddleware);

// == Роуты ==
app.use("/api", userRouter);

app.use(errorHandlerMiddleware);
