# Лабораторная работа №7 — Работа с базой данных (SQLite) и CRUD-операции

## Студент

**ФИО:** Фарзад Афзалли  
**Группа:** 932404  
**Дисциплина:** Веб-технологии  
**Вариант:** 16 — «Заметки с тегами» (множественные теги)

## 1. Цель работы

Изучить основы работы с реляционными базами данных SQLite, реализовать CRUD-операции и интегрировать их с Express.

## 2. Описание проекта

В данной лабораторной работе была продолжена разработка веб-приложения из предыдущих лабораторных работ.

В проект добавлена база данных SQLite для хранения заметок с несколькими тегами. Реализован API, позволяющий создавать, получать, обновлять и удалять заметки, а также выполнять поиск по тегам.

Весь функционал предыдущих лабораторных работ сохранён.

## 3. Используемые технологии

- HTML5 — структура веб-страницы.
- CSS3 — оформление веб-страницы.
- JavaScript — логика клиентской и серверной частей.
- Node.js — среда выполнения JavaScript на сервере.
- Express — создание сервера и обработка HTTP-запросов.
- SQLite — реляционная база данных.
- SQL — выполнение запросов к базе данных.
- JSON — хранение и передача структурированных данных.
- npm — управление зависимостями проекта.
- PWA — установка приложения и поддержка офлайн-режима.
- Git и GitHub — контроль версий и хранение исходного кода.

Для работы с SQLite используется встроенный модуль `node:sqlite`. Дополнительная установка пакета `sqlite3` не требуется.

## 4. Структура проекта

    Laba 7/
    ├── img/
    ├── js/
    │   └── script.js
    ├── srs/
    │   └── styles.css
    ├── .gitignore
    ├── database.js
    ├── database.db
    ├── index.html
    ├── manifest.json
    ├── notes.js
    ├── package.json
    ├── package-lock.json
    ├── README.md
    ├── server.js
    └── service-worker.js

Назначение основных файлов:

- `server.js` — сервер Express, маршруты API и валидация данных.
- `database.js` — подключение к SQLite и создание таблицы.
- `database.db` — файл базы данных.
- `notes.js` — функции для выполнения CRUD-операций.
- `manifest.json` — конфигурация PWA.
- `service-worker.js` — кеширование статических файлов.
- `.gitignore` — исключение зависимостей и файлов базы данных из Git.

Файл `database.db` создаётся автоматически при первом запуске сервера.

## 5. Структура базы данных

Название таблицы: `notes`.

| Поле  | Тип данных                        | Описание                         |
| ----- | --------------------------------- | -------------------------------- |
| id    | INTEGER PRIMARY KEY AUTOINCREMENT | Уникальный идентификатор заметки |
| title | TEXT NOT NULL                     | Название заметки                 |
| body  | TEXT                              | Содержимое заметки               |
| tags  | TEXT NOT NULL DEFAULT '[]'        | Массив тегов в формате JSON      |

Теги хранятся в базе данных в виде JSON-текста.

Для преобразования массива в строку используется `JSON.stringify()`, а для обратного преобразования — `JSON.parse()`.

## 6. CRUD-операции

| Операция            | HTTP-метод | SQL-команда |
| ------------------- | ---------- | ----------- |
| Create — создание   | POST       | INSERT      |
| Read — чтение       | GET        | SELECT      |
| Update — обновление | PUT        | UPDATE      |
| Delete — удаление   | DELETE     | DELETE      |

CRUD-функции вынесены в отдельный модуль `notes.js`.

Реализованы следующие функции:

- `getAllNotes()` — получение всех заметок или фильтрация по тегу.
- `getNoteById()` — получение заметки по идентификатору.
- `createNote()` — создание заметки.
- `updateNote()` — обновление заметки.
- `deleteNote()` — удаление заметки.
- `parseNote()` — преобразование JSON-текста тегов в массив.

Для выполнения SQL-запросов используются подготовленные выражения и параметры, что позволяет избежать SQL-инъекций при передаче пользовательских данных.

## 7. Маршруты API

| Метод  | Маршрут           | Описание                   |
| ------ | ----------------- | -------------------------- |
| GET    | /                 | Главная страница           |
| GET    | /about            | Информация обо мне         |
| GET    | /api/status       | Состояние сервера          |
| GET    | /api/temp         | Конвертация температуры    |
| GET    | /api/notes        | Получение всех заметок     |
| GET    | /api/notes?tag=js | Фильтрация заметок по тегу |
| POST   | /api/notes        | Создание заметки           |
| PUT    | /api/notes/:id    | Обновление заметки         |
| DELETE | /api/notes/:id    | Удаление заметки           |

## 8. Валидация данных

Перед созданием и обновлением заметки выполняется проверка входных данных:

- Название заметки должно быть непустой строкой.
- Содержимое заметки должно быть строкой.
- Теги должны быть массивом непустых строк.
- Идентификатор заметки должен быть положительным целым числом.
- Параметр поиска по тегу должен быть непустой строкой.

При передаче некорректных данных сервер возвращает HTTP 400.

При обращении к несуществующей заметке сервер возвращает HTTP 404.

## 9. Фильтрация по тегам

Для поиска заметок по тегам используется функция SQLite `json_each()`.

Поиск выполняется по точному совпадению тега. Например, запрос с тегом `js` не возвращает заметки, содержащие только тег `nodejs`.

Пример запроса:

    GET /api/notes?tag=js

## 10. Запуск проекта

Для запуска проекта используется Node.js версии 22.13.1 со встроенным модулем SQLite.

Установка зависимостей:

    npm install

Запуск сервера:

    node server.js

Адрес приложения:

    http://localhost:3000/

## 11. Тестирование

Тестирование проводилось с помощью браузера, PowerShell и инструментов разработчика Chrome DevTools.

Ниже приведены тестовые запросы и результаты. Идентификаторы заметок соответствуют использованным тестовым данным. При повторном создании базы данных идентификаторы могут отличаться.

### Тест 1. Проверка SQLite

Команда:

    node -e "const { DatabaseSync } = require('node:sqlite'); const db = new DatabaseSync(':memory:'); console.log(db.prepare('SELECT 1 AS test').get()); db.close();"

Результат:

    [Object: null prototype] { test: 1 }

SQLite работает корректно.

Статус: успешно.

### Тест 2. Проверка зависимостей

Команда:

    npm audit

Результат:

    found 0 vulnerabilities

После удаления внешнего пакета sqlite3 и перехода на встроенный модуль node:sqlite уязвимости в npm-зависимостях не обнаружены.

Статус: успешно.

### Тест 3. Запуск сервера и создание базы данных

Команда:

    node server.js

Результат:

    Database initialized successfully
    Server started on port 3000

База данных и таблица созданы автоматически.

Статус: успешно.

### Тест 4. Проверка структуры таблицы

Команда:

    node -e "const db = require('./database'); console.table(db.prepare('PRAGMA table_info(notes)').all()); db.close();"

Результат:

| Поле  | Тип     |
| ----- | ------- |
| id    | INTEGER |
| title | TEXT    |
| body  | TEXT    |
| tags  | TEXT    |

Все необходимые поля присутствуют.

Статус: успешно.

### Тест 5. Проверка CRUD-функций

Функции проверены отдельно до подключения к Express.

| Функция       | Результат                                  | Статус  |
| ------------- | ------------------------------------------ | ------- |
| createNote()  | Заметка создана                            | Успешно |
| getAllNotes() | Список заметок получен                     | Успешно |
| getNoteById() | Заметка получена при создании и обновлении | Успешно |
| updateNote()  | Данные заметки изменены                    | Успешно |
| deleteNote()  | Заметка удалена, возвращено true           | Успешно |

### Тест 6. Получение пустого списка заметок

Запрос:

    GET /api/notes

Ответ:

    []

HTTP-код: 200 OK.

Статус: успешно.

### Тест 7. Получение всех заметок

Запрос:

    GET /api/notes

Пример ответа:

    [
      {
        "id": 2,
        "title": "Startup Research",
        "body": "Research potential customers",
        "tags": ["startup", "business"]
      },
      {
        "id": 3,
        "title": "Website Development",
        "body": "Learn JavaScript",
        "tags": ["js", "development"]
      }
    ]

HTTP-код: 200 OK.

Статус: успешно.

### Тест 8. Создание новой заметки

Запрос PowerShell:

    Invoke-RestMethod -Uri "http://localhost:3000/api/notes" -Method Post -ContentType "application/json" -Body '{"title":"Business Plan","body":"Prepare a startup business plan","tags":["startup","business"]}'

Ответ:

    {
      "id": 4,
      "title": "Business Plan",
      "body": "Prepare a startup business plan",
      "tags": ["startup", "business"]
    }

HTTP-код: 201 Created.

Статус: успешно.

### Тест 9. Создание заметки с пустым названием

Запрос:

    Invoke-RestMethod -Uri "http://localhost:3000/api/notes" -Method Post -ContentType "application/json" -Body '{"title":"","body":"Test note","tags":["test"]}'

Ответ:

    {
      "error": "Title must not be empty"
    }

HTTP-код: 400 Bad Request.

Статус: успешно, некорректные данные отклонены.

### Тест 10. Передача тегов в виде строки

Запрос:

    Invoke-RestMethod -Uri "http://localhost:3000/api/notes" -Method Post -ContentType "application/json" -Body '{"title":"Test Note","body":"Testing validation","tags":"startup"}'

Ответ:

    {
      "error": "Tags must be an array of non-empty strings"
    }

HTTP-код: 400 Bad Request.

Статус: успешно, некорректные данные отклонены.

### Тест 11. Передача числа в массиве тегов

Запрос:

    Invoke-RestMethod -Uri "http://localhost:3000/api/notes" -Method Post -ContentType "application/json" -Body '{"title":"Test Note","body":"Testing validation","tags":["startup",123]}'

Ответ:

    {
      "error": "Tags must be an array of non-empty strings"
    }

HTTP-код: 400 Bad Request.

Статус: успешно, некорректный массив отклонён.

### Тест 12. Обновление существующей заметки

Запрос:

    Invoke-RestMethod -Uri "http://localhost:3000/api/notes/4" -Method Put -ContentType "application/json" -Body '{"title":"Updated Business Plan","body":"Prepare a financial and marketing strategy","tags":["business","finance","marketing"]}'

Ответ:

    {
      "id": 4,
      "title": "Updated Business Plan",
      "body": "Prepare a financial and marketing strategy",
      "tags": ["business", "finance", "marketing"]
    }

HTTP-код: 200 OK.

Статус: успешно, заметка обновлена.

### Тест 13. Обновление заметки с пустым названием

Запрос:

    Invoke-RestMethod -Uri "http://localhost:3000/api/notes/4" -Method Put -ContentType "application/json" -Body '{"title":"","body":"Test","tags":["test"]}'

Ответ:

    {
      "error": "Title must not be empty"
    }

HTTP-код: 400 Bad Request.

Статус: успешно, некорректные данные отклонены.

### Тест 14. Обновление несуществующей заметки

Запрос:

    Invoke-RestMethod -Uri "http://localhost:3000/api/notes/99999" -Method Put -ContentType "application/json" -Body '{"title":"Test","body":"Test","tags":["test"]}'

Ответ:

    {
      "error": "Note not found"
    }

HTTP-код: 404 Not Found.

Статус: успешно.

### Тест 15. Обновление заметки с некорректным ID

Запрос:

    Invoke-RestMethod -Uri "http://localhost:3000/api/notes/abc" -Method Put -ContentType "application/json" -Body '{"title":"Test","body":"Test","tags":["test"]}'

Ответ:

    {
      "error": "Invalid note ID"
    }

HTTP-код: 400 Bad Request.

Статус: успешно.

### Тест 16. Удаление существующей заметки

Запрос:

    Invoke-RestMethod -Uri "http://localhost:3000/api/notes/4" -Method Delete

Ответ:

    {
      "message": "Note deleted successfully"
    }

HTTP-код: 200 OK.

Статус: успешно, заметка удалена из базы данных.

### Тест 17. Повторное удаление заметки

Запрос:

    Invoke-RestMethod -Uri "http://localhost:3000/api/notes/4" -Method Delete

Ответ:

    {
      "error": "Note not found"
    }

HTTP-код: 404 Not Found.

Статус: успешно.

### Тест 18. Удаление заметки с некорректным ID

Запрос:

    Invoke-RestMethod -Uri "http://localhost:3000/api/notes/abc" -Method Delete

Ответ:

    {
      "error": "Invalid note ID"
    }

HTTP-код: 400 Bad Request.

Статус: успешно.

### Тест 19. Фильтрация по тегу js

Запрос:

    GET /api/notes?tag=js

Ответ:

    [
      {
        "id": 3,
        "title": "Website Development",
        "body": "Learn JavaScript",
        "tags": ["js", "development"]
      }
    ]

HTTP-код: 200 OK.

Статус: успешно.

### Тест 20. Фильтрация по тегу business

Запрос:

    GET /api/notes?tag=business

Ответ:

    [
      {
        "id": 2,
        "title": "Startup Research",
        "body": "Research potential customers",
        "tags": ["startup", "business"]
      }
    ]

HTTP-код: 200 OK.

Статус: успешно.

### Тест 21. Поиск несуществующего тега

Запрос:

    GET /api/notes?tag=python

Ответ:

    []

HTTP-код: 200 OK.

Статус: успешно, совпадения отсутствуют.

### Тест 22. Поиск с пустым тегом

Запрос:

    GET /api/notes?tag=

Ответ:

    {
      "error": "Invalid tag parameter"
    }

HTTP-код: 400 Bad Request.

Статус: успешно.

### Тест 23. Проверка точного совпадения тегов

Запрос:

    GET /api/notes?tag=j

Ответ:

    []

HTTP-код: 200 OK.

Статус: успешно, частичное совпадение не учитывается.

### Тест 24. Проверка сохранения данных

Порядок проверки:

1. Создание заметок.
2. Остановка сервера.
3. Повторный запуск сервера.
4. Выполнение GET /api/notes.

Результат: ранее созданные заметки сохраняются в базе данных после перезапуска сервера.

Статус: успешно.

### Тест 25. Проверка функционала предыдущих лабораторных работ

| Функциональность                        | Результат |
| --------------------------------------- | --------- |
| Загрузка главной страницы               | Успешно   |
| Загрузка статических файлов             | Успешно   |
| Добавление и удаление идей стартапов    | Успешно   |
| Переключение темы                       | Успешно   |
| Сохранение данных в localStorage        | Успешно   |
| Получение статуса сервера               | Успешно   |
| API конвертации температуры             | Успешно   |
| Работа PWA                              | Успешно   |
| Работа клиентской части в офлайн-режиме | Успешно   |

Для выполнения запросов к API заметок и конвертации температуры необходим доступ к серверу.

## 12. HTTP-коды ответов

| Код | Название              | Описание                    |
| --- | --------------------- | --------------------------- |
| 200 | OK                    | Запрос выполнен успешно     |
| 201 | Created               | Новая заметка создана       |
| 400 | Bad Request           | Некорректные входные данные |
| 404 | Not Found             | Заметка не найдена          |
| 500 | Internal Server Error | Внутренняя ошибка сервера   |

## 13. Результат работы

В ходе лабораторной работы была создана база данных SQLite и реализованы CRUD-операции для управления заметками.

Реализована валидация входных данных, обработка ошибок и фильтрация заметок по тегам с использованием JSON-функций SQLite.

CRUD-функции вынесены в отдельный модуль и подключены к маршрутам Express.

Проведено тестирование реализованного функционала. Основные требования варианта №16 выполнены.

Функционал предыдущих лабораторных работ сохранён.

## 14. Примечание

В используемой версии Node.js модуль node:sqlite имеет экспериментальный статус. При запуске сервера может появляться предупреждение ExperimentalWarning, которое не препятствует работе приложения.

Содержимое веб-страницы, комментарии в коде и названия коммитов написаны на английском языке.

Работа выполнена в учебных целях.
