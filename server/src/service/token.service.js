import jwt from "jsonwebtoken";
import { ENV } from "../config/env.js";
import { Token } from "../models/token.model.js";

class TokenService {
    generateTokens(payload) {
        const accessToken = jwt.sign(payload, ENV.JWT_ACCESS_SECRET, {
            expiresIn: "15m"
        });

        const refreshToken = jwt.sign(payload, ENV.JWT_REFRESH_SECRET, {
            expiresIn: "30d",
        });

        return { accessToken, refreshToken };
    }

    validateAccessToken(token) {
        try {
            const userData = jwt.verify(token, ENV.JWT_ACCESS_SECRET);
            return userData;
        } catch (error) {
            return null;
        }
    }

    validateRefreshToken(token) {
        try {
            const userData = jwt.verify(token, ENV.JWT_REFRESH_SECRET);
            return userData;
        } catch (error) {
            return null;
        }
    }

    async saveRefreshToken(userId, refreshToken) {
        const tokenData = await Token.findOne({ user: userId });
        if (tokenData) {
            tokenData.refreshToken = refreshToken;
            return await tokenData.save();
        };

        const token = await Token.create({ user: userId, refreshToken });
        return token;
    }

    async removeToken(refreshToken) {
        const token = await Token.deleteOne({ refreshToken });
        return token;
    }

    async findToken(refreshToken) {
        const token = await Token.findOne({ refreshToken });
        return token;
    }
};

export const tokenService = new TokenService();