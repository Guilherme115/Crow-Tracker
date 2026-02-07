# Documentação do Projeto: Crow Tracker (God Mode Analytics)

Esta documentação serve como guia mestre para o desenvolvimento e manutenção do **Crow Tracker**, uma plataforma SaaS de Inteligência Competitiva para Brawl Stars.

## 1. Visão Geral
O objetivo é fornecer insights de nível profissional ("God Mode") para jogadores e times competitivos, analisando desempenho em partidas, identificando metas e estratégias de times rivais.

### Fluxo de Dados
1.  **Coleta (Python Client):** Um script local (`track_client.py`) simula a visão do jogador, capturando estatísticas da partida em tempo real (frames, abates, precisão).
2.  **Ingestão (Go Backend):** A API recebe esses dados, valida e armazena.
3.  **Processamento (Hexagonal Core):** Regras de negócio associam jogadores a times profissionais e calculam métricas.
4.  **Armazenamento (SQLite):** Dados persistidos localmente em `data/crow_tracker.db`.
5.  **Visualização (React Frontend):** Dashboard para o usuário ver seu desempenho e dados do cenário competitivo.

---

## 2. Arquitetura do Backend (Golang)
O backend segue a **Arquitetura Hexagonal (Ports & Adapters)** para garantir desacoplamento e testabilidade.

### Estrutura de Pastas
```
backend-go/
├── cmd/
│   └── main.go                # Ponto de Entrada (Injeção de Dependência)
├── internal/
│   ├── core/                  # O "Coração" (Business Logic Pura)
│   │   ├── domain/            # Entidades (User, Match, Team, Player)
│   │   ├── ports/             # Interfaces (Contratos de Entrada/Saída)
│   │   └── services/          # Casos de Uso (AuthService, MatchService, RosterService)
│   └── adapters/              # O "Mundo Externo"
│       ├── handler/           # HTTP (Gin Framework) - Driving Adapter
│       └── repository/        # Banco de Dados (SQLite) - Driven Adapter
```

### Componentes Chave

#### A. Core (Domínio e Serviços)
*   **AuthService:** Gerencia registro e login de usuários. Criptografa senhas com `bcrypt`. Garante que apenas usuários com `BrawlTag` válida (ou mockada) entrem.
*   **RosterService:** Mantém em memória (carregado de JSONs) a lista de todos os jogadores e times profissionais (ex: Tribe Gaming, Zeta Division). Permite saber rapidamente qual time um jogador pertence.
*   **MatchService:** Recebe dados brutos de partidas, valida e salva. Calcula estatísticas agregadas (ex: Melhores Mapas).

#### B. Adapters (Conectores)
*   **HTTPHandler (Gin):** Expõe as rotas REST (`/api/register`, `/api/track`, `/api/matches`). Converte JSON para objetos de Domínio.
*   **SQLiteRepository:** Implementa a persistência. Usa SQL puro para máxima performance e controle. Tabelas: `users`, `matches`, `scrims`.

---

## 3. Banco de Dados (SQLite)
O arquivo do banco fica em `backend-go/data/crow_tracker.db`.

### Esquema
*   **users:** `id`, `email`, `password_hash`, `brawl_tag`
*   **matches:** `id`, `user_id`, `brawler`, `result`, `stats` (shots, accuracy), `timestamp`
*   **scrims (Futuro):** `team_a`, `team_b`, `winner`, `map`

---

## 4. Frontend (React)
*   **Localização:** Pasta `crow tracker-new`.
*   **Stack:** React, TypeScript, Vite.
*   **Integração:**
    *   **Login:** POST `/api/login` (via `Auth.tsx`).
    *   **Registro:** POST `/api/register` (via `Auth.tsx`).
    *   **Dashboard:** GET `/api/matches` e GET `/api/analytics/...` (via `Dashboard.tsx`).
*   **Componentes Principais:**
    *   `Auth.tsx`: Gerencia autenticação e estado do usuário.
    *   `Dashboard.tsx`: Exibe estatísticas e rankings.
    *   `Onboarding.tsx`: Configuração inicial do time.

## 5. Próximos Passos (Roadmap Técnico)
1.  **Brawl Stars API:** Criar um *Worker* em Go para buscar dados reais da API oficial da Supercell (batalhas recentes, log de batalhas).
2.  **Machine Learning:** Evoluir o `track_client.py` para usar YOLO (Computer Vision) e ler a tela do jogo de verdade.