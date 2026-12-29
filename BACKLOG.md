# Backlog da FastFeet Mobile

Este documento registra o estado atual do repositorio `fast-feet-mobile` e as expansoes planejadas para o cliente mobile em React Native (Expo), alinhado ao contrato da `fast-feet-api` (contrato base v1.2.1; ambiente local na v1.2.2). Uma story so deve ser marcada como concluida quando seus criterios de aceite estiverem atendidos e as verificacoes relevantes passarem.

## Legenda e estado geral

- **Concluida**: implementacao, seguranca, documentacao e verificacoes exigidas estao presentes.
- **Parcial**: ha implementacao util, mas faltam itens descritos na story ou expansoes planejadas.
- **Pendente**: nao ha implementacao funcional suficiente para considerar a story iniciada.
- `[x]` significa concluido e verificado; `[ ]` significa trabalho restante.

| Epic | Estado atual |
| --- | --- |
| Epic 1: Infraestrutura, rede e autenticacao | Parcial |
| Epic 2: Perfil e seguranca da conta | Parcial |
| Epic 3: Jornada do entregador | Parcial (layout inicial concluido na v0.1.2) |
| Epic 4: Jornada do destinatario e notificacoes | Pendente |
| Epic 5: Qualidade, testes e UX resiliente | Parcial |
| Epic 6: Documentacao e build | Parcial |

## Marco concluido: v0.1.2 (layout inicial do Figma)

- Projeto configurado com Expo SDK 58, React Native 0.88.1, React 19.3, Expo Router (`src/app/`) e TypeScript 6.
- Todas as telas do layout inicial implementadas: splash animada, login com overlay de erro, recuperacao de senha, listagem de entregas (abas, filtros e header recolhivel no scroll), detalhes do pacote, retirada e confirmacao de entrega com camera e overlays de sucesso.
- Upload `multipart/form-data` para `POST /packets/:id/delivered` validado ponta a ponta com `fast-feet-api` e LocalStack/R2 local (bucket `fast-feet` criado automaticamente via `scripts/init-s3.sh` com LF e `+x`).
- Padronizacao de codigo com Prettier (`.prettierrc`), ESLint (`eslint.config.js`), `eslint-plugin-simple-import-sort`, `cSpell.words` no VS Code e scripts `format`, `lint`, `check-up`, `typecheck` e `release`.
- `npm run check-up` e `npm run typecheck` passando na `v0.1.2`.

### Historico de releases e commits relevantes

- `675004a` — Initial commit (`create-expo 5.1.10`).
- `c654d0c` — Limpeza do boilerplate do template.
- `30115f1` — Configuracao de ESLint, Prettier, ordenacao de imports e scripts de release.
- `3f0fcb9` — Backlog inicial alinhado com FastFeet API v1.2.1.
- `8ea6e01` / `af4e3b9` — Splash screen animada com suporte a SVG, JSDoc e remocao do arquivo legado.
- `d5d485c` — Telas de login e recuperacao de senha.
- `32901e9` (`v0.1.1`) — Integracao de autenticacao, persistencia de sessao, listagem de entregas, detalhes e retirada de pacote.
- `06c8c05` — Fluxo completo de confirmacao de entrega com camera (`expo-camera`), upload `multipart/form-data`, reorganizacao de `/packets/[id]` em `[id]/index.tsx` e `[id]/confirm.tsx`, e `PacketSuccessOverlay` reutilizavel.
- `d911421` — Identificacao de pacotes pelos ultimos 4 caracteres do UUID (`#XXXX`) no `PacketCard` e remocao do `displayIndex` em `src/screens/deliveries/home/index.tsx`.
- `ff75662` — Traducao e atualizacao do `README.md`.
- `40bea3d` — Adicao de `câmera` ao `cSpell.words` no `.vscode/settings.json`.
- `90662a9` (`v0.1.2`) — Release fechando o layout inicial.

---

## Epic 1: Infraestrutura, rede e autenticacao

Objetivo: conectar o aplicativo com seguranca a `fast-feet-api`, persistir a sessao JWT e direcionar cada usuario ao fluxo correspondente ao seu papel atual.

### Story 1.1: Configurar base do projeto, qualidade e padronizacao (P0)

**Estado: Concluida.**

Arquivos verificados: `package.json`, `tsconfig.json`, `eslint.config.js`, `.prettierrc`, `.vscode/settings.json`, `src/app/_layout.tsx`, `src/app/index.tsx`.

- [x] Inicializar projeto com Expo Router e TypeScript em `src/app/` (`675004a`).
- [x] Remover telas e assets de demonstracao do template inicial (`c654d0c`).
- [x] Configurar Prettier, ESLint com `simple-import-sort`, `typecheck`, `check-up` e `commit-and-tag-version` (`30115f1`).
- [x] Validar execucao no emulador Android e passagem limpa de `npm run check-up` e `npm run typecheck` (`90662a9` / `v0.1.2`).

Criterio de aceite: `npm run check-up` e `npm run typecheck` passam sem erros e o aplicativo renderiza no emulador Android.

### Story 1.2: Configurar ambiente, tipos da API e cliente HTTP com armazenamento seguro (P0)

**Estado: Parcial.**

Arquivos previstos/atuais: `.env.example`, `src/config/env.ts`, `src/services/api.ts`, `src/services/storage/token-storage.ts`, `src/types/api.ts`.

- [x] Configurar interceptor de `Authorization: Bearer <token>` e `Idempotency-Key` via UUID para transicoes de pacote (`v0.1.1`).
- [x] Interceptar respostas `401` para remover o token e acionar a navegacao para login (`v0.1.1`).
- [ ] Documentar em `.env.example` como configurar `EXPO_PUBLIC_API_URL` para web, emulador Android (`10.0.2.2`) e dispositivo fisico (`adb reverse`).
- [ ] Confirmar os DTOs em `src/types/api.ts` contra o `/api-json` atual da `fast-feet-api` (`v1.2.2`).
- [ ] Definir a politica de armazenamento do `access_token` na web (usa `expo-secure-store` no nativo e `sessionStorage` na web).

Criterio de aceite: requisicoes autenticadas enviam o bearer token automaticamente, respostas `401` encerram a sessao localmente e os tipos refletem o contrato OpenAPI atual.

### Story 1.3: Implementar splash, login, recuperacao de senha, cadastro e roteamento por papel (P0)

**Estado: Parcial.**

Arquivos previstos/atuais: `src/contexts/auth-context.tsx`, `src/app/(auth)/login.tsx`, `src/app/(auth)/forgot-password.tsx`, `src/app/(auth)/register.tsx`, `src/app/_layout.tsx`.

- [x] Implementar splash screen animada com suporte a SVG (`8ea6e01`, `af4e3b9`).
- [x] Implementar tela de login consumindo `POST /auth`, com CPF mascarado na UI e enviado sem mascara, senha, overlay de erro e feedback de falha de rede (`d5d485c`, `v0.1.1`).
- [x] Implementar tela informativa de recuperacao de senha (`Esqueceu sua senha?`) conforme layout inicial (`d5d485c`).
- [x] Consultar `GET /profile` apos login ou ao reabrir o app com token salvo para obter os dados atualizados e o `role` vigente no banco (`v0.1.1`).
- [ ] Implementar tela de cadastro publico consumindo `POST /accounts` (nome, CPF, e-mail e senha com minimo de 6 caracteres), informando criacao de conta `DELIVERER` e tratando conflito `409`.
- [ ] Proteger grupos de rotas no Expo Router: redirecionar nao autenticados para `(auth)/login`, `DELIVERER` para `(deliverer)` e `RECIPIENT` para `(recipient)`.
- [ ] Implementar tratamento especifico para `ADMIN` (hoje exibe mensagem generica para papeis diferentes de `DELIVERER`; gestao administrativa sera feita no painel web).

Criterio de aceite: usuario autenticado permanece logado ao reabrir o app enquanto o token for valido, e cada papel acessa apenas seu grupo de telas.

---

## Epic 2: Perfil e seguranca da conta

Objetivo: permitir que o usuario autenticado consulte e atualize seus dados cadastrais, altere sua senha e encerre sua conta com seguranca.

### Story 2.1: Visualizar, editar e excluir o proprio perfil (P1)

**Estado: Parcial.**

Arquivos previstos: `src/app/(deliverer)/profile.tsx`, `src/app/(recipient)/profile.tsx`, `src/components/profile/profile-screen.tsx`.

- [x] Implementar logout, removendo o token salvo, limpando o estado autenticado e retornando ao login (`v0.1.1`).
- [ ] Exibir e editar nome e e-mail via `PUT /profile`, atualizando o estado global apos `204` e tratando erros de validacao (`400`).
- [ ] Implementar exclusao da propria conta via `DELETE /profile` protegida por dialogo de confirmacao explicito, encerrando a sessao apos `204`.

Criterio de aceite: alteracoes de perfil refletem imediatamente na interface e o logout ou exclusao de conta remove o token seguro e retorna ao login.

### Story 2.2: Alterar senha da propria conta (P1)

**Estado: Pendente.**

Arquivos previstos: `src/app/(deliverer)/change-password.tsx`, `src/app/(recipient)/change-password.tsx`, `src/components/profile/change-password-form.tsx`.

- [ ] Validar localmente `currentPassword` obrigatoria, `newPassword` com minimo de 6 caracteres e confirmacao identica antes de chamar a API.
- [ ] Enviar `PATCH /profile/password` e tratar `204` (sucesso com feedback), `400` (payload invalido) e `401` (senha atual incorreta sem derrubar a sessao).

Criterio de aceite: senhas com menos de 6 caracteres sao bloqueadas antes da requisicao e erro de senha atual incorreta exibe mensagem especifica sem derrubar a sessao.

---

## Epic 3: Jornada do entregador

Objetivo: permitir que o entregador encontre pacotes disponiveis ou proximos, realize retiradas, visualize rotas de entrega e conclua entregas com comprovante fotografico.

### Story 3.1: Listar pacotes aguardando retirada e pacotes atribuidos ao entregador (P0)

**Estado: Parcial.**

Arquivos atuais: `src/app/(app)/index.tsx`, `src/screens/deliveries/home/index.tsx`, `src/components/deliveries/packet-card/index.tsx`, `src/services/packets.ts`.

- [x] Carregar pacotes disponiveis (`GET /packets/awaiting`) e pacotes do entregador (`GET /deliverer/packets`) com abas/seletores para pendentes, disponiveis e em rota (`v0.1.1`).
- [x] Implementar pull-to-refresh nas duas consultas de pacotes (`v0.1.1`).
- [x] Exibir progressao de status (incluindo badge `Devolvido` para `RETURNED`), codigo curto derivado dos ultimos 4 caracteres do UUID (`#XXXX`) e data de criacao/atualizacao nos cards (`d911421`).
- [ ] Implementar paginacao incremental (`page`, 20 itens por pagina).
- [ ] Oferecer filtros de interface por `state`, `city` e `neighborhood` (atualmente a busca filtra por bairro).

Criterio de aceite: entregador navega entre pacotes disponiveis e seus proprios pacotes com paginacao fluida, pull-to-refresh e filtros por endereco funcionais.

### Story 3.2: Buscar pacotes proximos por geolocalizacao (P1)

**Estado: Pendente.**

Arquivos previstos: `src/app/(deliverer)/nearby.tsx`, `src/hooks/use-current-location.ts`.

- [ ] Solicitar permissao de localizacao em primeiro plano via `expo-location` e obter `latitude` e `longitude` atuais do dispositivo.
- [ ] Consultar `GET /deliverer/packets/nearby` enviando `latitude`, `longitude`, `distance` (padrao `5000m`, com seletor de raio) e `page`.
- [ ] Exibir estado claro quando a permissao de GPS for negada, oferecendo atalho para abrir as configuracoes do sistema ou tentar novamente.

Criterio de aceite: com permissao concedida, o app lista pacotes `WITHDRAWN` do entregador dentro do raio selecionado; sem permissao, orienta o usuario sem falhar.

### Story 3.3: Visualizar detalhes do pacote e confirmar retirada (P0)

**Estado: Parcial.**

Arquivos atuais: `src/app/(app)/packets/[id]/index.tsx`, `src/screens/deliveries/details/index.tsx`, `src/components/deliveries/packet-success-overlay/index.tsx`, `src/services/packets.ts`.

- [x] Consultar `GET /packets/:id` e exibir destinatario, endereco, status e datas do pacote (`v0.1.1`).
- [x] Quando o status for `AWAITING_WITHDRAWAL`, exibir botao de retirada chamando `POST /packets/:id/withdrawal` com `Idempotency-Key`, invalidacao de cache e `PacketSuccessOverlay` (`v0.1.1`, `06c8c05`).
- [ ] Adicionar botao para abrir as coordenadas (`latitude`, `longitude`) ou endereco no aplicativo de mapas instalado no celular (Google Maps / Waze).
- [ ] Tratar `409` na retirada recarregando os detalhes e apresentando uma mensagem especifica.

Criterio de aceite: entregador visualiza o endereco completo, abre a rota no mapa externo e consegue retirar um pacote disponivel com atualizacao imediata do status.

### Story 3.4: Registrar comprovante fotografico e concluir entrega (P0)

**Estado: Concluida.**

Arquivos verificados: `app.json`, `package.json`, `src/app/(app)/packets/[id]/confirm.tsx`, `src/screens/deliveries/confirm/index.tsx`, `src/screens/deliveries/confirm/styles.ts`, `src/screens/deliveries/details/index.tsx`, `src/components/deliveries/delivery-photo-viewer/index.tsx`, `src/components/deliveries/delivery-photo-viewer/styles.ts`, `src/components/deliveries/packet-success-overlay/index.tsx`, `src/services/packets.ts`, `src/utils/delivery-photo.ts`.

- [x] Capturar foto pela camera via `expo-camera` com tratamento de permissao e `onMountError` (`06c8c05`).
- [x] Exibir pre-visualizacao da foto capturada com opcao de refazer antes de confirmar a entrega (`06c8c05`).
- [x] Exibir botao de confirmar entrega na `PacketDetailsScreen` apenas para pacotes `WITHDRAWN` (`06c8c05`).
- [x] Enviar `POST /packets/:id/delivered` em `multipart/form-data` com campo `file` e `Idempotency-Key`, invalidar cache de `packets`, exibir `PacketSuccessOverlay` e tratar `400`, `403`, `404`, `409`, `413`, `5xx` e timeout (`06c8c05`, `v0.1.2`).
- [x] Permitir selecionar imagem da galeria via `expo-image-picker` e validar formato (`JPEG`, `PNG` ou `WebP`) e tamanho maximo de `5 MB` no client antes do envio (`src/utils/delivery-photo.ts`, `expo-file-system`).
- [x] Quando o pacote estiver `DELIVERED`, permitir visualizar o comprovante consultando `GET /packets/:id/delivery-photo` pela URL temporaria pre-assinada (`url`), usando `DeliveryPhotoViewer` com retry em caso de falha ou expiracao.

Criterio de aceite: pacotes `WITHDRAWN` atribuidos ao entregador so sao marcados como `DELIVERED` apos upload valido da foto, e o comprovante pode ser visualizado posteriormente pela URL temporaria.

### Story 3.5: Registrar devolucao de pacote em rota (P2 — expansao)

**Estado: Pendente.**

- [ ] Permitir marcar um pacote `WITHDRAWN` como devolvido usando a rota de devolucao da `fast-feet-api`, com confirmacao explicita e atualizacao imediata do card (badge `Devolvido` ja suportado no `PacketCard`).

Criterio de aceite: pacotes devolvidos transitam para `RETURNED`, exibem o badge correspondente e atualizam a listagem do entregador.

---

## Epic 4: Jornada do destinatario e notificacoes

Objetivo: permitir que o destinatario acompanhe o andamento de suas encomendas, visualize o comprovante de entrega e gerencie suas notificacoes.

### Story 4.1: Listar pacotes do destinatario e acompanhar detalhes/comprovante (P1)

**Estado: Pendente.**

Arquivos previstos: `src/app/(recipient)/index.tsx`, `src/app/(recipient)/packets/[id].tsx`.

- [ ] Listar pacotes do destinatario autenticado via `GET /packets` com paginacao (`page`) e pull-to-refresh.
- [ ] Exibir detalhes do pacote via `GET /packets/:id` com linha do tempo visual dos status (`AWAITING_WITHDRAWAL` -> `WITHDRAWN` -> `DELIVERED` / `RETURNED`).
- [ ] Quando o status for `DELIVERED`, carregar e exibir a foto do comprovante de entrega via `GET /packets/:id/delivery-photo`.

Criterio de aceite: destinatario visualiza apenas seus proprios pacotes, acompanha o status atualizado e acessa a foto do comprovante quando entregue.

### Story 4.2: Listar notificacoes e marcar como lidas (P1)

**Estado: Pendente.**

Arquivos previstos: `src/app/(recipient)/notifications.tsx`, `src/components/notifications/notification-item.tsx`.

- [ ] Consultar `GET /notifications` com paginacao (`page`) e filtro alternavel `unreadOnly` (todas vs. nao lidas).
- [ ] Destacar visualmente notificacoes com `readAt === null` e exibir contador de nao lidas na navegacao do destinatario.
- [ ] Ao tocar em uma notificacao nao lida, chamar `PATCH /notifications/:id/read`, atualizar `readAt` na lista de forma idempotente e navegar para os detalhes do pacote (`packetId`).

Criterio de aceite: destinatario filtra notificacoes nao lidas, marca itens como lidos com persistencia na API e navega diretamente ao pacote relacionado.

---

## Epic 5: Qualidade, testes e UX resiliente

Objetivo: garantir consistencia visual, tratamento uniforme de erros HTTP e cobertura de testes nos fluxos criticos do cliente mobile.

### Story 5.1: Padronizar componentes de interface e tratamento de erros da API (P1)

**Estado: Parcial.**

Arquivos atuais: `src/components/ui/`, `src/components/form/`, `src/components/deliveries/packet-success-overlay/`, `src/constants/theme.ts`.

- [x] Bloquear duplo clique durante login, retirada e upload de comprovante (`deliverMutation.isPending`).
- [ ] Completar componentes reutilizaveis de UI (`Button`, `FormInput`, `CpfInput`, `PasswordInput` e `PacketSuccessOverlay` existem; faltam componentes dedicados de status, vazio e carregamento, alem de suporte demonstrado a tema claro/escuro).
- [ ] Centralizar o mapeamento de erros da API (`400`, `401`, `403`, `404`, `409`, `413`, `5xx` e rede/timeout) em utilitario compartilhado (atualmente `getDeliveryErrorMessage` esta local em `PacketConfirmScreen`).

Criterio de aceite: nenhuma tela exibe erros crus de stack/Axios ao usuario e todas as listas possuem estados dedicados de carregamento, vazio e erro com tentativa novamente.

### Story 5.2: Implementar testes automatizados de fluxos e integracao HTTP (P1)

**Estado: Pendente.**

Arquivos previstos: `jest.config.js`, `src/**/*.spec.ts`, `src/**/*.spec.tsx`.

- [ ] Configurar `jest-expo` e `@testing-library/react-native` com script `npm run test` no `package.json`.
- [ ] Testar armazenamento seguro de token, anexacao do header Bearer e logout automatico em resposta `401`.
- [ ] Testar validacoes de formulario (CPF, senha minima de 6 caracteres e limite de 5 MB na foto de entrega).
- [ ] Testar fluxos principais de tela: login/redirecionamento por papel, retirada de pacote, envio multipart de entrega e leitura de notificacao.

Criterio de aceite: `npm run test`, `npm run check-up` e `npm run typecheck` passam no terminal sem dependencias externas ativas.

---

## Epic 6: Documentacao e build

Objetivo: manter o `README.md` fiel ao projeto e validar a geracao de build instalavel para Android.

### Story 6.1: Alinhar README, variaveis de ambiente e build Android (P2)

**Estado: Parcial.**

Arquivos previstos/atuais: `README.md`, `.env.example`, `app.json`, `eas.json`.

- [x] Traduzir e atualizar o `README.md` (`ff75662`).
- [ ] Revisar o `README.md` para confirmar remocao total de referencias ao template antigo (`explore.tsx`, `app-tabs.tsx`) e fidelidade a estrutura atual de `src/`, adicionando capturas/GIFs do app.
- [ ] Documentar configuracao de `.env` com `EXPO_PUBLIC_API_URL` (`localhost`, `10.0.2.2`, IP local), `adb reverse` e execucao junto a `fast-feet-api` local.
- [ ] Finalizar `app.json` com identidade e permissoes necessarias, configurar `eas.json` e validar build/preview Android.

Criterio de aceite: qualquer desenvolvedor consegue clonar o repositorio, configurar `.env`, conectar na `fast-feet-api` local e rodar o app e os testes seguindo apenas o `README.md`.
