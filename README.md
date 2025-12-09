Этот проект состоит из нескольких микросервисов:

* **Auth Service (NestJS + Prisma + PostgreSQL)**
* **Order Service (Python/NestJS + RabbitMQ)**
* **Notification Service (Python + RabbitMQ)**
* **Discovery Service (NestJS)**
* **API Gateway (NestJS)**
* **Frontend (Angular)**
* **PostgreSQL + RabbitMQ (infra)**

Все сервисы (кроме фронтенда) запускаются через **Docker Compose**.

---

# 📦 1. Установка и запуск Docker микросервисов

## ▶️ Запуск всех сервисов

```bash
docker compose up --build -d
```

Это:

✔ Запустит PostgreSQL
✔ Запустит RabbitMQ
✔ Соберёт и запустит все микросервисы
✔ Выполнит миграции Prisma в Auth Service
✔ Зарегистрирует сервисы в Discovery

Проверить статус всех сервисов:

```bash
docker compose ps
```

Остановить всё:

```bash
docker compose down -v
```

---

# 🧱 2. Что делает каждый микросервис

## 🔐 Auth Service ([http://localhost:5005](http://localhost:5005))

Отвечает за:

* регистрацию пользователей
* авторизацию
* выдачу JWT токена

Примеры запросов:

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"12345"}'

curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"12345"}'
```

---

## 🛒 Order Service ([http://localhost:6000](http://localhost:6000))

Создаёт заказы, отправляет сообщения в RabbitMQ.

Пример:

```bash
curl -X POST http://localhost:3000/orders \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"product":"Book","price":20}'
```

---

## 🔔 Notification Service (RabbitMQ listener)

Не имеет HTTP API.

Он слушает очередь RabbitMQ и показывает уведомления в логах:

```bash
docker logs notification-service -f
```

Пример уведомления:

```
[NotificationService] New order received: {"product":"Book","price":20}
```

---

## 🌐 API Gateway ([http://localhost:3000](http://localhost:3000))

Фронтенд работает через него.

Он:

* перенаправляет /auth/register и /auth/login → в Auth Service
* перенаправляет /orders → в Order Service
* защищает маршруты через JWT
* предоставляет `/services` список всех микросервисов

Проверить:

```bash
curl http://localhost:3000/services
```

---

## 🧭 Discovery Service ([http://localhost:4000](http://localhost:4000))

Хранит список всех микросервисов.

Проверить:

```bash
curl http://localhost:4000/services
```

---

# 🎨 3. Запуск Frontend (Angular)

Перейти в папку:

```bash
cd frontend/frontend
```

Установить зависимости:

```bash
npm install
```

Запустить dev-сервер:

```bash
npm start
```

Приложение откроется по адресу:

👉 **[http://localhost:4200](http://localhost:4200)**

Полный билд (прод):

```bash
npm run build
```

Выходной каталог:

```
frontend/frontend/dist/frontend
```

---

# 🧪 4. Как протестировать работу всех сервисов

## ✔ Проверить регистрацию

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"user@test.com","password":"12345"}'
```

## ✔ Проверить логин

```bash
TOKEN=$(curl -s -X POST http://localhost:3000/auth/login \
 -H "Content-Type: application/json" \
 -d '{"email":"user@test.com","password":"12345"}' | jq -r .token)
```

## ✔ Получить профиль

```bash
curl http://localhost:3000/profile \
  -H "Authorization: Bearer $TOKEN"
```

## ✔ Создать заказ

```bash
curl -X POST http://localhost:3000/orders \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"product":"MacBook","price":2400}'
```

## ✔ Проверить уведомления

```bash
docker logs notification-service --tail 20
```

---

# 🏗 5. Структура проекта

```
microservices-app/
│
├── auth-service/
├── order-service/
├── notification-service/
├── gateway/
├── discovery-service/
├── frontend/
│   └── frontend/
│       ├── src/
│       ├── dist/
│       └── package.json
│
├── docker-compose.yml
└── README.md
```

---

# 🛠 6. Полезные команды

## Просмотр логов сервиса

```bash
docker logs auth-service -f
```

## Пересборка всех сервисов

```bash
docker compose up --build -d
```

## Полная очистка с удалением volume

```bash
docker compose down -v
```

## Проверить база в PostgreSQL

```bash
docker exec -it postgres psql -U user -d microservices_db
```

---

# 🎯 7. Основной поток работы пользователя

1️⃣ Пользователь открывает фронтенд → [http://localhost:4200](http://localhost:4200)
2️⃣ Регистрируется или логинится
3️⃣ Фронтенд сохраняет JWT
4️⃣ Пользователь может:

* смотреть профиль
* создавать заказы
  5️⃣ Notification service показывает уведомления в логах
  6️⃣ Gateway защищает доступ с помощью JWT

