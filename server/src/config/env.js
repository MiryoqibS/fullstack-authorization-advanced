import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, "../.env") });

export const ENV = {
    PORT: process.env.PORT || 8080,
    MONGO_URI: process.env.MONGO_URI,
    MAIL_USER: process.env.MAIL_USER,
    MAIL_PASSWORD: process.env.MAIL_PASSWORD,
    JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET,
    JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET,
    API_URL: process.env.API_URL,
    CLIENT_URL: process.env.CLIENT_URL,
    SALT_ROUNDS: process.env.SALT_ROUNDS,
};