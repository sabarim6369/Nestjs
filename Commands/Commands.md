# 🚀 NestJS CLI Cheat Sheet

A quick reference for the most commonly used NestJS CLI commands.

---

# 📦 Installation

## Install Nest CLI

```bash
npm install -g @nestjs/cli
```

## Check Version

```bash
nest --version
```

## Help

```bash
nest --help
```

---

# 🏗️ Create a Project

```bash
nest new project-name
```

Example:

```bash
nest new hospital-api
```

---

# ⚡ Generate Components

## Module

```bash
nest g module users
```

Short:

```bash
nest g mo users
```

Creates:

```
users/
└── users.module.ts
```

---

## Controller

```bash
nest g controller users
```

Short:

```bash
nest g co users
```

Creates:

```
users/
└── users.controller.ts
```

Automatically registers the controller inside the nearest module.

---

## Service

```bash
nest g service users
```

Short:

```bash
nest g s users
```

Creates:

```
users/
└── users.service.ts
```

Automatically registers it in `providers`.

---

## Resource ⭐⭐⭐⭐⭐ (Recommended)

Creates:

- Module
- Controller
- Service
- DTO
- Entity
- CRUD methods

```bash
nest g resource users
```

Short:

```bash
nest g res users
```

During generation choose:

```
REST API
```

---

## Class

```bash
nest g class users/dto/create-user.dto
```

Short:

```bash
nest g cl users/dto/create-user.dto
```

---

## Interface

```bash
nest g interface users/interfaces/user
```

Short:

```bash
nest g i users/interfaces/user
```

---

## Middleware

```bash
nest g middleware logger
```

Short:

```bash
nest g mi logger
```

---

## Guard

```bash
nest g guard auth
```

Short:

```bash
nest g gu auth
```

---

## Pipe

```bash
nest g pipe validation
```

Short:

```bash
nest g pi validation
```

---

## Interceptor

```bash
nest g interceptor logging
```

Short:

```bash
nest g in logging
```

---

## Exception Filter

```bash
nest g filter http
```

Short:

```bash
nest g f http
```

---

## Decorator

```bash
nest g decorator roles
```

Short:

```bash
nest g d roles
```

---

## Gateway (WebSocket)

```bash
nest g gateway chat
```

Short:

```bash
nest g ga chat
```

---

## Library (Monorepo)

```bash
nest g library shared
```

Short:

```bash
nest g lib shared
```

---

## Application (Monorepo)

```bash
nest g application admin
```

Short:

```bash
nest g app admin
```

---

# ⚙️ Useful Flags

## Skip Test File

```bash
nest g co users --no-spec
```

---

## Generate Without Folder

```bash
nest g co users --flat
```

---

## Dry Run (Preview)

```bash
nest g co users --dry-run
```

---

# ▶️ Run Project

Development

```bash
npm run start:dev
```

Normal

```bash
npm run start
```

Production

```bash
npm run start:prod
```

---

# 🏗️ Build Project

```bash
npm run build
```

---

# 🧪 Testing

Run Unit Tests

```bash
npm run test
```

Watch Mode

```bash
npm run test:watch
```

Coverage

```bash
npm run test:cov
```

End-to-End Tests

```bash
npm run test:e2e
```

---

# 📝 Formatting

Format Code

```bash
npm run format
```

Lint

```bash
npm run lint
```

---

# 📦 Common Nest Packages

## Configuration

```bash
npm install @nestjs/config
```

## Validation

```bash
npm install class-validator class-transformer
```

## Swagger

```bash
npm install @nestjs/swagger swagger-ui-express
```

## Authentication (JWT)

```bash
npm install @nestjs/jwt passport passport-jwt @nestjs/passport
```

## Prisma

```bash
npm install prisma @prisma/client
```

## TypeORM

```bash
npm install @nestjs/typeorm typeorm
```

## Mongoose

```bash
npm install @nestjs/mongoose mongoose
```

---

# 📁 Typical Folder Structure

```
src/
│
├── app.module.ts
├── app.controller.ts
├── app.service.ts
├── main.ts
│
├── auth/
│   ├── auth.module.ts
│   ├── auth.controller.ts
│   └── auth.service.ts
│
├── users/
│   ├── dto/
│   ├── entities/
│   ├── users.module.ts
│   ├── users.controller.ts
│   └── users.service.ts
│
└── products/
    ├── products.module.ts
    ├── products.controller.ts
    └── products.service.ts
```

---

# 🚀 Recommended Workflow

## Learning NestJS

```bash
nest g mo users
nest g co users
nest g s users
```

This helps you understand how modules, controllers, and services are connected.

---

## Production Projects

```bash
nest g res users
```

This creates an entire feature and automatically registers the `UsersModule` inside `AppModule`.

---

# ⭐ Most Frequently Used Commands

```bash
# Create Project
nest new project-name

# Generate Feature
nest g mo users
nest g co users
nest g s users

# Generate Complete CRUD Resource
nest g res users

# Run Project
npm run start:dev

# Build
npm run build

# Test
npm run test
```

---

# 💡 Pro Tip

For **small demos**, generating only a controller is fine:

```bash
nest g co users
```

For **real-world applications**, every feature should have its own module:

```text
AppModule
│
├── AuthModule
├── UsersModule
├── ProductsModule
├── OrdersModule
└── PaymentsModule
```

This modular architecture is one of the main strengths of NestJS and is the standard approach used in production applications.