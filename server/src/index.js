import { connectDB } from "./config/database.js";
import { app } from "./config/app.js";
import { ENV } from "./config/env.js";

// == Запуск сервера ==
const PORT = ENV.PORT || 8080;

export const start = async () => {
    try {
        await connectDB();
        const server = app.listen(PORT, () => {
            console.log(`сервер запущен на порту: ${PORT}`);
        });
        return server;
    } catch (error) {
        console.log(`сервер не смог запуститься: ${error.message}`);
    };
};

if (process.env.NODE_ENV !== "test") {
    start();
};