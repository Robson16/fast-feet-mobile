# FastFeet Mobile

![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020)
![React Native](https://img.shields.io/badge/React%20Native-0.88.1-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0.3-3178C6)
![License](https://img.shields.io/badge/License-MIT-blue)

Aplicativo mobile do **FastFeet**, uma empresa ficticia de entregas criada a partir do desafio 5 do programa **Ignite** da Rocketseat.

## Visao geral

Este projeto usa **Expo** e **React Native** com roteamento baseado em arquivos via **Expo Router**. Atualmente ele contem a estrutura inicial de navegacao e componentes de interface do template, pronta para receber as telas de login, entregas e acompanhamento do entregador.

A API REST que fornece os dados da aplicacao esta no repositorio [fast-feet-api](https://github.com/Robson16/fast-feet-api). Ela oferece autenticacao JWT, perfis por funcao e operacoes de entregas.

## Tecnologias

- Expo SDK 58
- React Native 0.88.1
- React 19.3
- Expo Router
- TypeScript 6
- React Native Reanimated
- React Native Gesture Handler
- React Native Safe Area Context

## Estrutura do projeto

```text
.
├── assets/
│   └── images/              # Icones, splash screen e imagens da interface
├── src/
│   ├── app/
│   │   ├── _layout.tsx      # Provedor de tema e navegacao principal
│   │   ├── index.tsx        # Tela inicial
│   │   └── explore.tsx      # Tela de exploracao e exemplos
│   ├── components/
│   │   ├── app-tabs.tsx     # Navegacao por abas
│   │   ├── app-tabs.web.tsx # Navegacao adaptada para web
│   │   └── ui/             # Componentes de interface reutilizaveis
│   ├── constants/           # Tema, espacamentos e dimensoes
│   ├── hooks/               # Hooks de tema e plataforma
│   └── global.css           # Estilos globais da versao web
├── app.json                 # Configuracao do aplicativo Expo
├── package.json
└── tsconfig.json
```

## Pre-requisitos

- Node.js 20 ou superior
- npm
- Android Studio, Android Emulator ou dispositivo fisico com Expo Go
- Xcode para executar no simulador iOS, em macOS

## Instalacao

```bash
git clone https://github.com/Robson16/fast-feet-mobile.git
cd fast-feet-mobile
npm install
```

## Executando o aplicativo

Inicie o servidor de desenvolvimento:

```bash
npm start
```

Opcoes para executar o app:

```bash
npm run android
npm run ios
npm run web
```

No terminal do Expo, use `a` para abrir o Android, `i` para abrir o iOS e `w` para abrir a versao web.

## Desenvolvimento

Os arquivos dentro de `src/app/` sao telas gerenciadas pelo roteamento do Expo Router. Para incluir uma nova rota, adicione um arquivo nesta pasta e referencie-o pelo layout ou por um componente de navegacao.

Os componentes compartilhados ficam em `src/components/`, os estilos e tokens visuais em `src/constants/theme.ts`, e os hooks reutilizaveis em `src/hooks/`.

O projeto suporta tema claro e escuro conforme a configuracao do sistema. Os componentes usam estilos responsivos para Android, iOS e web.

## Integracao com a API

O app foi projetado para consumir a [FastFeet API](https://github.com/Robson16/fast-feet-api). A API fornece:

- login e renovacao do perfil autenticado
- operacoes de perfil do usuario
- gerenciamento de entregadores, destinatarios e encomendas
- retirada e devolucao de encomendas
- confirmacao de entrega com comprovante
- notificacoes para destinatarios

A API pode ser executada separadamente com o Docker:

```bash
cd ../fast-feet-api
npm install
cp .env.example .env
docker-compose up -d
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

A documentacao Swagger fica disponivel em `http://localhost:3333/api` enquanto o servidor da API estiver ativo.

Para integrar o aplicativo:

1. use `http://localhost:3333` no web
2. use `http://10.0.2.2:3333` no Android Emulator
3. use o endereco IP local da maquina no dispositivo fisico
4. envie o token JWT no header `Authorization: Bearer <token>`
5. armazene o token com uma solucao segura para dados sensiveis no dispositivo

Evite usar `localhost` no celular fisico ou no Android Emulator, pois esse endereco se refere ao proprio dispositivo.

## Requisitos da API

Durante o uso das rotas autenticadas, a API espera um token JWT retornado por `POST /auth`. Os perfis disponiveis sao `ADMIN`, `DELIVERER` e `RECIPIENT`.

Exemplo de autenticacao:

```http
POST /auth
Content-Type: application/json

{
  "cpf": "00000000000",
  "password": "senha"
}
```

A resposta contem o token de acesso usado nas requisições protegidas:

```http
Authorization: Bearer <access-token>
```

## Scripts

| Comando | Descricao |
| --- | --- |
| `npm start` | inicia o servidor de desenvolvimento |
| `npm run android` | abre o app no Android |
| `npm run ios` | abre o app no iOS |
| `npm run web` | inicia a versao web |
| `npm run lint` | executa o Expo ESLint |
| `npm run reset-project` | cria uma copia limpa do projeto dentro da estrutura proposta pelo template |

## Qualidade

Execute o lint e a verificacao de tipos antes de enviar alteracoes:

```bash
npm run lint
npx tsc --noEmit
```

## Aplicativo em producao

Para gerar builds com os servicos da Expo:

```bash
npx eas-cli@latest build:configure
npx eas-cli@latest build --platform android
npx eas-cli@latest build --platform ios
```

Consulte a configuracao em `app.json` antes de publicar icones, identificadores, nome ou esquema de URL.

## Layout

Prototipo de interface no Figma:
[FastFeet Layout](https://www.figma.com/file/hn0qGhnSHDVst7oaY3PF72/FastFeet?type=design&node-id=0-1&mode=design)

## Licenca

Este projeto esta licenciado sob a MIT License. Consulte o arquivo [LICENSE](./LICENSE).

## Contribuicoes

Sugestoes e pull requests sao bem-vindos. Antes de contribuir, execute lint e typecheck localmente.

Desenvolvido com ❤️ por Robson Henrique Rodrigues.
