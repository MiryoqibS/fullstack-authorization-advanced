import { ApiError } from "../errors/ApiError.js";

export const errorHandlerMiddleware = (error, req, res, next) => {
    console.log(`Ошибка: ${error.message}`);

    if (error instanceof ApiError) {
        return res.status(error.status).json({ message: error.message, errors: error.errors });
    };

    return res.status(500).json({ message: "ошибка сервера" })
};