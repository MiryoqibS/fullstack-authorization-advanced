import request from "supertest";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import { app } from "../config/app.js";
import { start } from "../index.js";
import { User } from "../models/user.model.js";
import { Token } from "../models/token.model.js";
import { ENV } from "../config/env.js";

let server;
let user;
let token;

beforeAll(async () => {
    server = await start();
});

beforeEach(async () => {
    const hashedPassword = await bcrypt.hash("123456", Number(ENV.SALT_ROUNDS));

    user = await User.create({
        email: "Miryoqib_test@gmail.com",
        password: hashedPassword,
        isActivated: true,
    });

    token = await Token.create({
        user: user._id,
        refreshToken: "test-refresh-token-048hjnhv",
    });
});

afterAll(async () => {
    await mongoose.connection.close();
    server.close()
});

describe("должен вернуть массив пользователей", () => {
    test("GET /api/users", async () => {
        const loginResponse = await request(app)
            .post("/api/login")
            .send({ email: user.email, password: "123456" });

        const accessToken = loginResponse.body.accessToken;

        const response = await request(app)
            .get("/api/users")
            .set("Authorization", `Bearer ${accessToken}`);

        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    })
})