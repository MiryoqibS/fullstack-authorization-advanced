import { User } from "../models/user.model.js";
import bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";
import { mailService } from "./mail.service.js";
import { tokenService } from "./token.service.js";
import { UserDto } from "../dtos/user.dto.js";
import { ENV } from "../config/env.js";
import { ApiError } from "../errors/ApiError.js";

class UserService {
    // == Получение списка пользователей ==
    async getUsers() {
        return await User.find()
            .select("-password -isActivated -activationLink -__v");
    }

    // == Регистрация пользователя ==
    async registration(email, password) {
        if (!email) throw ApiError.BadRequest("электронная почта пользователя не передана");
        if (!password) throw ApiError.BadRequest("пароль пользователя не передана");

        const candidate = await User.findOne({ email });
        if (candidate) throw ApiError.BadRequest("пользователь с такой почтой уже существует");

        // Хэшируем пароль
        const hashedPassword = await bcrypt.hash(password, Number(ENV.SALT_ROUNDS));

        // Создаём ссылку для активации
        const activationLink = uuidv4();

        // Создаём пользователя
        const user = await User.create({
            email,
            password: hashedPassword,
            activationLink,
        });

        // Отправляем ссылку на подтверждения аккаунта
        await mailService.sendActivationLink(email, `${ENV.API_URL}/api/activate/${activationLink}`);

        // Создаём JWT (access, refresh) токены
        const userDto = new UserDto(user);
        const tokens = tokenService.generateTokens({ ...userDto });
        await tokenService.saveRefreshToken(userDto.id, tokens.refreshToken);

        return { ...tokens, user: userDto };
    }

    // == Подтверждения аккаунта пользователя ==
    async activate(activationLink) {
        const user = await User.findOne({ activationLink });
        if (!user) throw ApiError.BadRequest("аккаунт для подтверждения не был найден");
        user.isActivated = true;
        await user.save();
    }

    // == Авторизация пользователя ==
    async login(email, password) {
        const user = await User.findOne({ email });
        if (!user) throw ApiError.BadRequest("аккаунт по переданной электронной почте не был найден");

        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) throw ApiError.BadRequest("пе правильный пароль");

        const userDto = new UserDto(user);
        const tokens = tokenService.generateTokens({ ...userDto });

        await tokenService.saveRefreshToken(userDto.id, tokens.refreshToken);
        return { ...tokens, user: userDto };
    }

    // == Обновление (refresh) токена ==
    async refresh(refreshToken) {
        if (!refreshToken) throw ApiError.UnauthorizedError();

        const userData = tokenService.validateRefreshToken(refreshToken);
        const token = await tokenService.findToken(refreshToken);

        if (!userData || !token) throw ApiError.UnauthorizedError();
        
        const user = await User.findById(userData.id);
        const userDto = new UserDto(user);
        const tokens = tokenService.generateTokens({ ...userDto });

        await tokenService.saveRefreshToken(userDto.id, tokens.refreshToken);
        return { ...tokens, user: userDto };

    }

    // == Выход из аккаунта ==
    async logout(refreshToken) {
        const token = await tokenService.removeToken(refreshToken);
        return token;
    }
};

export const userService = new UserService();