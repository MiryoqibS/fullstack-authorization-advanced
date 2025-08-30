export const requestsLoggerMiddleware = (req, res, next) => {
    console.group("Запрос")
    console.log("===================================");
    console.log(`Время: ${new Date().toISOString()}`);
    console.log(`Метод: ${req.method}`);
    console.log(`URL: ${req.originalUrl}`);
    console.log(`IP: ${req.ip}`);
    console.log(`Params: ${JSON.stringify(req.params, null, 2)}`);
    console.log(`Query: ${JSON.stringify(req.query, null, 2)}`);
    console.log("===================================");
    console.groupEnd("Запрос");
    next()
};