# 🔐 Fullstack Advanced Auth

> Fullstack-приложение с продвинутой авторизацией.  
> Фронтенд — **React + MobX**, бэкенд — **Express + Mongoose**.  
> Реализованы современные механики безопасности:
>
> - `JWT` (`access` + `refresh`)
> - Хранение refresh-токена в `httpOnly` `cookie`
> - Подтверждение регистрации через email
> - Разграничение ролей (`user`, `admin`)
> - Глобальная обработка ошибок и валидация

---

## ⚙️ Технологии

### 🎨 Frontend

- React
- MobX
- Axios
- React Router DOM

### 🛢️ Backend

- Node.js
- Express
- Mongoose (MongoDB)
- JWT (access + refresh)
- bcrypt
- nodemailer
- uuid
- cookie-parser
- express-validator

---

## 📂 Структура проекта

### Frontend

```plaintext
📦client
┣ 📂src
┃ ┣ 📂components
┃ ┃ ┗ 📜LoginForm.tsx
┃ ┣ 📂http
┃ ┃ ┗ 📜index.ts
┃ ┣ 📂models
┃ ┃ ┣ 📂response
┃ ┃ ┃ ┗ 📜AuthResponse.ts
┃ ┃ ┗ 📜IUser.ts
┃ ┣ 📂services
┃ ┃ ┣ 📜AuthService.ts
┃ ┃ ┗ 📜UserService.ts
┃ ┣ 📂store
┃ ┃ ┗ 📜store.ts
┃ ┣ 📜App.tsx
┃ ┣ 📜index.tsx
┃ ┣ 📜react-app-env.d.ts
┃ ┣ 📜reportWebVitals.ts
┃ ┗ 📜setupTests.ts
┣ 📜package-lock.json
┣ 📜package.json
┗ 📜tsconfig.json
```

### Backend

```plaintext
📦server
┣ 📂src
┃ ┣ 📂config
┃ ┃ ┣ 📜app.js
┃ ┃ ┣ 📜database.js
┃ ┃ ┣ 📜env.js
┃ ┃ ┗ 📜transporter.js
┃ ┣ 📂controller
┃ ┃ ┗ 📜user.controller.js
┃ ┣ 📂dtos
┃ ┃ ┗ 📜user.dto.js
┃ ┣ 📂errors
┃ ┃ ┗ 📜ApiError.js
┃ ┣ 📂middlewares
┃ ┃ ┣ 📜auth.middleware.js
┃ ┃ ┣ 📜errorHandler.middleware.js
┃ ┃ ┗ 📜requestsLogger.middleware.js
┃ ┣ 📂models
┃ ┃ ┣ 📜token.model.js
┃ ┃ ┗ 📜user.model.js
┃ ┣ 📂routes
┃ ┃ ┗ 📜user.routes.js
┃ ┣ 📂service
┃ ┃ ┣ 📜mail.service.js
┃ ┃ ┣ 📜token.service.js
┃ ┃ ┗ 📜user.service.js
┃ ┣ 📂tests
┃ ┃ ┗ 📜user.test.js
┃ ┣ 📜.env
┃ ┣ 📜index.js
┃ ┗ 📜jest.config.js
┣ 📜package-lock.json
┗ 📜package.json
```

---

## 🚀 Основные возможности

- ✅ Регистрация с подтверждением email
- ✅ Авторизация по email и паролю
- ✅ Обновление `accessToken` через `refreshToken` (cookie)
- ✅ Выход из системы с удалением refresh-токена
- ✅ Проверка ролей (`user` / `admin`)
- ✅ Тестирование через **Jest + Supertest**
