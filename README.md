# AI Code Review Assistant

Веб-приложение для автоматизированного анализа исходного кода и формирования рекомендаций по его улучшению с использованием больших языковых моделей (LLM).

**Статус проекта:** активная разработка. Frontend-инфраструктура настроена, бизнес-функциональность находится на этапе проектирования.

## Назначение

Проект предназначен для автоматизации предварительного Code Review, обнаружения потенциальных ошибок и повышения качества исходного кода.

Основные цели:

- Анализ исходного кода с использованием LLM.
- Обнаружение потенциальных ошибок и проблем качества.
- Формирование структурированных рекомендаций.
- Классификация проблем по категориям и критичности.
- Предоставление примеров исправления.
- Оценка качества ответов языковых моделей.

## MVP

Планируемая функциональность первой версии:

- Ввод исходного кода.
- Поддержка JavaScript и TypeScript.
- Отправка кода на анализ.
- Получение структурированного результата Code Review.
- Отображение обнаруженных проблем и рекомендаций.
- Поддержка русского и английского языков интерфейса.

## Технологический стек

### Frontend

- React 19, TypeScript и Vite
- TanStack Query для серверного состояния
- TanStack Form установлен для будущих форм
- Fetch API и CSS
- i18next, react-i18next и i18next-http-backend

### Тестирование

- Vitest
- React Testing Library
- jsdom
- Vitest Coverage V8
- Playwright
- Node.js Test Runner

### Code Quality

- ESLint
- TypeScript ESLint
- Stylelint
- Prettier
- Husky
- Кастомные архитектурные проверки

### Backend (Planned)

- Go
- net/http
- REST API
- JSON
- OpenAPI

### AI / LLM

- Ollama
- Qwen2.5-Coder 7B
- Local GPU inference
- Structured Output (Planned)
- LLM Evals (Planned)

## Архитектура

Frontend использует адаптированный Feature-Sliced Design для React. В `src/main.tsx` компонент `AppProviders` подключает локализацию и клиент TanStack Query.

Основные слои:

- `app` — инициализация и глобальная конфигурация.
- `pages` — страницы приложения.
- `features` — бизнес-функциональность.
- `shared` — общая техническая инфраструктура.

Архитектурные требования описаны в [docs/architecture.md](docs/architecture.md).

Правила работы AI-агентов описаны в [AGENTS.md](AGENTS.md).

## Структура проекта

```text
.
├── docs/                 # Документация проекта
├── e2e/                  # End-to-end тесты
├── public/
│   └── i18n/             # Словари переводов
├── scripts/              # Инфраструктурные проверки
│   ├── architecture/
│   ├── eslint/
│   └── stylelint/
├── src/
│   ├── main.tsx
│   ├── index.html
│   ├── styles.css
│   └── app/
│       ├── app.tsx
│       ├── providers/
│       ├── __tests__/
│       ├── features/
│       └── shared/
├── .husky/               # Git hooks
├── AGENTS.md
├── vite.config.mts
├── eslint.config.js
├── stylelint.config.mjs
├── playwright.config.ts
└── package.json
```

Директории функциональных модулей создаются по мере необходимости.

### Architecture Diagrams

Диаграммы описывают целевую архитектуру MVP.

| Диаграмма                                                         | Описание                        |
| ----------------------------------------------------------------- | ------------------------------- |
| [System Context](docs/diagrams/system-context.drawio.svg)         | C4 Level 1                      |
| [Container Diagram](docs/diagrams/container-diagram.drawio.svg)   | C4 Level 2                      |
| [Backend Components](docs/diagrams/backend-components.drawio.svg) | C4 Level 3                      |
| [Code Review Sequence](docs/diagrams/review-sequence.drawio.svg)  | Последовательность анализа кода |

### System Context

![System Context](docs/diagrams/system-context.drawio.svg)

### Container Diagram

![Container Diagram](docs/diagrams/container-diagram.drawio.svg)

## Локальный запуск

### Требования

- Node.js 24.22.3 (см. `.nvmrc`).
- npm 11.19.1 (см. `package.json`).
- Git.

### Установка зависимостей

```bash
npm ci
```

### Запуск приложения

```bash
npm start
```

Development server доступен по адресу:

http://localhost:4200

### Production build

```bash
npm run build
```

## Разработка

Перед началом работы необходимо ознакомиться с архитектурным регламентом проекта.

Общий порядок разработки:

1. Определить архитектурную ответственность изменяемой функциональности.
2. Реализовать необходимые изменения.
3. Добавить или обновить соответствующие тесты.
4. Выполнить форматирование.
5. Запустить обязательные проверки.
6. Выполнить дополнительные проверки согласно характеру изменений.
7. Создать Git commit.

### Форматирование

```bash
npm run format
npm run format:check
```

### Линтинг

```bash
npm run lint
npm run lint:fix
npm run lint:styles
npm run lint:styles:fix
```

### Архитектурные проверки

```bash
npm run lint:structure
npm run lint:rules
```

### Проверка типов

```bash
npm run check-types
```

### Quality Gate

```bash
npm run check
```

Команда выполняет обязательные локальные проверки:

- Prettier.
- ESLint.
- Stylelint.
- Проверку архитектурной структуры.
- Проверку типов.
- Unit и integration тесты.

Husky автоматически запускает Quality Gate перед каждым Git commit. При наличии ошибок коммит блокируется.

`npm run lint:rules` запускается отдельно при изменениях инфраструктурных правил.

### CI

Workflows в `.github/workflows/` вызывают переиспользуемые workflows из [ai-review-platform/pipeline](https://github.com/ai-review-platform/pipeline) по тегу `v1.0.0`. Frontend CI выполняет параллельные проверки, сборку, coverage и Playwright E2E в двух шардах. Infrastructure CI запускается вручную. Результаты и артефакты доступны в Actions данного репозитория.

## Тестирование

### Unit и integration

Запуск в режиме наблюдения:

```bash
npm test
```

Однократный запуск:

```bash
npm run test:unit
```

### Coverage

```bash
npm run test:coverage
```

Coverage предназначен преимущественно для CI и не входит в локальный pre-commit.

### End-to-end

Перед первым запуском необходимо установить Chromium для Playwright:

```bash
npx playwright install chromium
```

Запуск E2E-тестов:

```bash
npm run test:e2e
```

Интерактивный режим:

```bash
npm run test:e2e:ui
```

Запуск с отображением браузера:

```bash
npm run test:e2e:headed
```

Просмотр отчёта:

```bash
npm run test:e2e:report
```

## Локализация

Приложение поддерживает русский и английский языки интерфейса.

Файлы переводов:

- `public/i18n/ru.json`
- `public/i18n/en.json`

В компонентах используйте `useTranslation()` из `react-i18next`. Конфигурация находится в `src/app/shared/config/i18n/`. Словари загружаются по HTTP из `/i18n/`. Основной язык — русский, резервный — английский.

## Безопасность

Ключи API языковых моделей и другие секреты не должны храниться в клиентском коде.

Взаимодействие с LLM, требующее использования приватных ключей, должно выполняться через backend.

## Roadmap

- [x] Настройка frontend-инфраструктуры.
- [x] Архитектурный контроль.
- [x] Локализация.
- [x] Unit и integration тестирование.
- [x] E2E-тестирование.
- [x] Локальный Quality Gate.
- [ ] Проектирование MVP.
- [ ] Проектирование backend.
- [ ] Определение API-контрактов.
- [ ] Интеграция LLM.
- [ ] Реализация Code Review.
- [ ] Structured Output.
- [ ] LLM Evals.
- [ ] Мониторинг стоимости и качества LLM.
- [x] CI для проверок изменений через репозиторий `pipeline`.
- [ ] Развёртывание приложения.
