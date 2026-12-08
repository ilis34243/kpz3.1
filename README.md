# secure-api-lab

Навчальний захищений REST API на Node.js та Express. API керує ресурсами `/documents` та `/employees`, а доступ до них захищений проміжними обробниками (middleware): аутентифікація за заголовками, авторизація за ролями та логування кожного запиту. Усі дані зберігаються в пам'яті (`data.js`).

Репозиторій: https://github.com/YourUsername/secure-api-lab

## Встановлення та запуск

```bash
npm install
npm start
```

Сервер працює на http://localhost:3000.

## Запуск тестового клієнта

Сервер має бути запущений в іншому терміналі:

```bash
npm test
```

## Користувачі

| Логін | Пароль | Роль |
| --- | --- | --- |
| user1 | password123 | user |
| admin1 | password123 | admin |

## Ендпоінти

Для захищених ендпоінтів потрібні заголовки `X-Login` та `X-Password`.

| Метод і URL | Опис | Доступ / заголовки | Тіло запиту | Коди відповіді |
| --- | --- | --- | --- | --- |
| `GET /` | Перевірка роботи сервера | Публічний | – | 200 OK |
| `GET /documents` | Список документів | X-Login, X-Password (будь-яка роль) | – | 200 OK; 401 Unauthorized |
| `POST /documents` | Створення документа | X-Login, X-Password (будь-яка роль) | `{ "title": "Test Doc", "content": "..." }` | 201 Created; 400 Bad Request (немає title/content); 401 Unauthorized |
| `DELETE /documents/:id` | Видалення документа за id | X-Login, X-Password (будь-яка роль) | – | 204 No Content; 401 Unauthorized; 404 Not Found |
| `GET /employees` | Список співробітників | X-Login, X-Password, роль **admin** | – | 200 OK; 401 Unauthorized; 403 Forbidden |
| будь-який інший | Неіснуючий маршрут | – | – | 404 Not Found |

## Скріншоти Postman

Додайте у теку `docs/` скріншоти сценаріїв (200, 201, 400, 401, 403, 404, 204) і підключіть їх тут:

```md
![401](docs/401.png)
![403](docs/403.png)
![404](docs/404.png)
```
