export class ApiError extends Error {
    constructor(status, message, errors = []) {
        super(message);
        this.status = status;
        this.errors = errors;
    }

    static UnauthorizedError() {
        return new ApiError(401, "пользователь не авторизован");
    }

    static BadRequest(message, error = []) {
        return new ApiError(400, message, error);
    }
}