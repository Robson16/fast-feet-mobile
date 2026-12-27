# FastFeet Mobile

![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020)
![React Native](https://img.shields.io/badge/React%20Native-0.88.1-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0.3-3178C6)
![License](https://img.shields.io/badge/License-MIT-blue)

A mobile application for managing packet deliveries for **FastFeet**, a fictional delivery company.

This project began as the **5th Challenge** developed for Rocketseat's **Ignite** program in 2023. It implements the mobile experience consumed by the [FastFeet API](https://github.com/Robson16/fast-feet-api), which started as the backend challenge for the same fictional delivery system.

## Overview

**FastFeet Mobile** is an Expo and React Native application built with file-based routing through **Expo Router**. It provides the deliverer experience for authentication, available and assigned packet lists, delivery details, neighborhood filtering, and packet withdrawal.

The client communicates with the REST API for authentication, user profiles, packet operations, delivery status changes, and role-based access. The API is maintained in the [fast-feet-api](https://github.com/Robson16/fast-feet-api) repository.

## Current capabilities

| Area | Implemented behavior |
| --- | --- |
| Authentication | CPF sign-in, session restoration, secure native token storage, automatic sign-out after unauthorized responses, and logout. |
| Navigation | Expo Router routes for the splash screen, login, forgotten-password guidance, authenticated home, and packet details. |
| Deliverer dashboard | Pending and completed packet tabs, pending scopes for all, available, and in-route packets, neighborhood search, pull-to-refresh, and completed-date grouping. |
| Packet details | Recipient and address information, lifecycle status, creation and update dates, and withdrawal for available packets. |
| API integration | Axios bearer-token injection, TanStack Query, automatic React Query invalidation after withdrawal, and Idempotency-Key headers for packet transitions. |

Other roles currently receive a basic authenticated placeholder rather than a complete role-specific interface. Delivery proof photo capture and recipient notification screens are not implemented yet. See [BACKLOG.md](./BACKLOG.md) for the tracked project status.

## Technologies

- **Expo SDK 58**
- **React Native 0.88.1**
- **React 19.3**
- **Expo Router**
- **TypeScript 6**
- **TanStack React Query**
- **Axios**
- **Expo SecureStore**
- **React Native Reanimated**
- **React Native Gesture Handler**
- **React Native Safe Area Context**
- **Lucide React Native**

## Architecture and project structure

The application uses Expo Router for routes and keeps UI screens and shared components outside the route entry files.

```text
.
├── assets/
│   └── images/                  # Icons, splash screen, and application images
├── src/
│   ├── app/
│   │   ├── (app)/               # Authenticated routes
│   │   ├── (auth)/              # Authentication routes
│   │   ├── _layout.tsx          # Root providers and status bar
│   │   └── index.tsx            # Session-aware splash entry
│   ├── components/
│   │   ├── auth/                # Authentication UI
│   │   ├── deliveries/          # Packet cards and withdrawal feedback
│   │   ├── form/                # CPF and password form controls
│   │   └── ui/                  # Reusable interface components
│   ├── config/                  # Environment configuration
│   ├── constants/               # Theme tokens
│   ├── contexts/                # Authentication state
│   ├── screens/                 # Screen implementations
│   ├── services/                # API and secure token storage
│   ├── types/                   # API contracts and shared types
│   └── utils/                   # Formatting and masking helpers
├── app.json                     # Expo application configuration
├── package.json
└── tsconfig.json
```

## Configuration and environment

Copy the example environment file:

```bash
cp .env.example .env
```

Set `EXPO_PUBLIC_API_URL` to an address that is reachable from the platform or device running the application:

| Environment | Example value |
| --- | --- |
| Web on the development machine | `http://localhost:3333` |
| Android Emulator | `http://10.0.2.2:3333` |
| Physical device | `http://<your-machine-local-ip>:3333` |

Example:

```dotenv
EXPO_PUBLIC_API_URL="http://10.0.2.2:3333"
```

When testing a physical Android device over USB, an alternative is to forward the API port and use `localhost`:

```bash
adb reverse tcp:3333 tcp:3333
```

Do not use `localhost` or `127.0.0.1` from a physical device or Android Emulator; those addresses refer to the device itself.

## Local development

### Prerequisites

- **Node.js** (>= 20.10.0)
- **npm**
- **Android Studio** and an Android Emulator, or a physical device with Expo Go
- **Xcode** for the iOS Simulator on macOS
- A running [FastFeet API](https://github.com/Robson16/fast-feet-api)

### Setup

1. Clone the repository and install dependencies:

```bash
git clone https://github.com/Robson16/fast-feet-mobile.git
cd fast-feet-mobile
npm install
```

2. Configure the API base URL as described above.

3. Start the Expo development server:

```bash
npm start
```

The available platform shortcuts are:

```bash
npm run android
npm run ios
npm run web
```

In the Expo terminal, press `a` for Android, `i` for iOS, and `w` for web.

## API integration

The mobile application and API are separate repositories that run independently:

- [FastFeet API](https://github.com/Robson16/fast-feet-api): REST backend, authentication, persistence, roles, packet rules, and object storage.
- [FastFeet Mobile](https://github.com/Robson16/fast-feet-mobile): Expo application that consumes the API.

Start the API first and follow its [README](https://github.com/Robson16/fast-feet-api/blob/main/README.md) for Docker, database, RSA key, and seed setup. Swagger is available at `http://localhost:3333/api` when the local API is running.

Protected requests require a JWT bearer token obtained from `POST /auth`:

```http
POST /auth
Content-Type: application/json

{
  "cpf": "00000000000",
  "password": "password"
}
```

The API returns an access token that the app stores locally and sends automatically:

```http
Authorization: Bearer <access-token>
```

The available API roles are `ADMIN`, `DELIVERER`, and `RECIPIENT`. The mobile deliverer flow uses `DELIVERER` accounts.

## Scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the Expo development server. |
| `npm run android` | Open the app on Android. |
| `npm run ios` | Open the app on iOS. |
| `npm run web` | Start the web version. |
| `npm run format` | Format the source files with Prettier. |
| `npm run lint` | Run ESLint on the source files. |
| `npm run check-up` | Format and lint the source files. |
| `npm run typecheck` | Run the TypeScript type checker. |
| `npm run upgrade:check` | Check Expo-compatible dependency versions. |
| `npm run upgrade:fix` | Apply Expo-compatible dependency upgrades. |
| `npm run release` | Create a release according to the configured versioning tool. |

## Tests and quality checks

Run the available formatting, lint, and type checks before submitting changes:

```bash
npm run check-up
npm run typecheck
```

Automated test files and a configured test runner are not present yet. Planned test coverage and implementation tasks are documented in [BACKLOG.md](./BACKLOG.md).

## Production builds

This repository uses Expo Application Services for cloud builds. Configure EAS before the first build:

```bash
npx eas-cli@latest build:configure
npx eas-cli@latest build --platform android
npx eas-cli@latest build --platform ios
```

Review `app.json` before publishing. It currently defines the application name, icon, URL scheme, orientation, platform settings, and Expo plugins.

## Application context

The mobile and API repositories implement the two main sides of FastFeet: the REST API manages data and business rules, while this application presents the user experience for authenticated roles.

The interface layout follows the proposed design on Figma:
[FastFeet Layout](https://www.figma.com/file/hn0qGhnSHDVst7oaY3PF72/FastFeet?type=design&node-id=0-1&mode=design)

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](./LICENSE) file for details.

## 🤝 Contributions

Feel free to contribute. Share suggestions, report issues, or open pull requests.

Before submitting a contribution, run the formatting, lint, and type-check commands locally.

Developed with ❤️ by Robson Henrique Rodrigues.
