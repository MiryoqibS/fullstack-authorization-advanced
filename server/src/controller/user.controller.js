import { ENV } from "../config/env.js";
import { ApiError } from "../errors/ApiError.js";
import { userService } from "../service/user.service.js";
import { validationResult } from "express-validator";

class UserController {
    // == Регистрация ==
    async registration(req, res, next) {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return next(ApiError.BadRequest("не валидные данные", errors.array()));
            }
            if (!req.body) throw ApiError.BadRequest("данные не были переданы");
            if (!req.body.email) throw ApiError.BadRequest("электронная почта не валидная");
            if (!req.body.password) throw ApiError.BadRequest("пароль не валидный");

            const { email, password } = req.body;

            const userData = await userService.registration(email, password);
            res.cookie("refreshToken", userData.refreshToken, {
                maxAge: 1000 * 60 * 60 * 24 * 30,
                httpOnly: true,
            });
            return res.status(200).json(userData);
        } catch (error) {
            next(error);
        }
    }

    // == Авторизация ==
    async login(req, res, next) {
        try {
            const { email, password } = req.body;
            const userData = await userService.login(email, password);
            res.cookie("refreshToken", userData.refreshToken, {
                maxAge: 1000 * 60 * 60 * 24 * 30,
                httpOnly: true,
            });
            return res.status(200).json(userData);
        } catch (error) {
            next(error);
        }
    }

    // == Выход ==
    async logout(req, res, next) {
        try {
            const { refreshToken } = req.cookies;
            const token = await userService.logout(refreshToken);
            res.clearCookie("refreshToken");
            return res.status(200).json(token);
        } catch (error) {
            next(error);
        }
    }

    // == Подтверждения аккаунта ==
    async activate(req, res, next) {
        try {
            const activationLink = req.params.link;
            await userService.activate(activationLink);
            return res.status(300).redirect(ENV.CLIENT_URL);
        } catch (error) {
            next(error);
        }
    }

    // == Обновление (access) токена ==
    async refresh(req, res, next) {
        try {
            const { refreshToken } = req.cookies;
            const userData = await userService.refresh(refreshToken);
            res.cookie("refreshToken", userData.refreshToken, {
                maxAge: 1000 * 60 * 60 * 24 * 30,
                httpOnly: true,
            });
            return res.status(200).json(userData);
        } catch (error) {
            next(error);
        }
    }

    // == Получение списка пользователей ==
    async getUsers(req, res, next) {
        try {
            const users = await userService.getUsers();
            return res.status(200).json(users);
        } catch (error) {
            next(error);
        }
    }
};

export const userController = new UserController();