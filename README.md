# Ski Lift Ticket — Queue Manager

Frontend (**Next.js** + **Chakra UI**) + backend (**FastAPI** + **PostgreSQL** w Dockerze.

## Wymagania

- **Node.js** 18+ i **npm**
- **Docker Desktop** (uruchomiony przed `docker:up`)

## Uruchomienie (2 kroki)

W katalogu projektu (tam gdzie jest `package.json` i `docker-compose.yml`):

```powershell
npm install          # tylko przy pierwszym uruchomieniu / po clone
npm run docker:up    # PostgreSQL + backend API (port 8000)
npm run dev          # frontend → http://localhost:3000
```

Otwórz [http://localhost:3000](http://localhost:3000) — **nie** otwieraj `localhost:8000` (to samo API, bez UI).

Zatrzymanie backendu: `npm run docker:down`

### Co robią skrypty

| Skrypt | Opis |
|--------|------|
| `npm run docker:up` | Buduje i uruchamia kontenery, czeka aż API odpowie na `/api/health` |
| `npm run dev` | Sprawdza backend, potem startuje Next.js z proxy `/api/*` → `localhost:8000` |
| `npm run dev:clean` | Czyści cache (OneDrive) i uruchamia dev od nowa |

Opcjonalnie skopiuj `.env.example` → `.env.local`, jeśli backend jest pod innym adresem:

```
BACKEND_URL=http://localhost:8000
```

### Logowanie demo

| Quick login | Email |
|-------------|-------|
| Client | `client@demo.skilift.pl` |
| Employee | `employee@demo.skilift.pl` |
| Manager | `manager@demo.skilift.pl` |
| Guest | `guest@demo.skilift.pl` |

Hasło przy logowaniu emailem może być dowolne (konta demo). Quick login wypełnia dane automatycznie.

### Typowe problemy

**Backend nie odpowiada** — uruchom Docker Desktop, potem `npm run docker:up`.

**Biała strona / błędy webpack / ChunkLoadError** — projekt w OneDrive czasem psuje cache:

```powershell
npm run dev:clean
```

**Port 3000 zajęty** — Next.js poda inny port w terminalu (np. 3001).

## API

- Health: [http://localhost:8000/api/health](http://localhost:8000/api/health)
- Docs: [http://localhost:8000/docs](http://localhost:8000/docs)

| Metoda | Ścieżka | Opis |
|--------|---------|------|
| POST | `/api/auth/login` | Logowanie |
| POST | `/api/auth/quick-login` | Quick login (role) |
| POST | `/api/auth/register` | Rejestracja |
| GET | `/api/client/dashboard` | Panel klienta |
| GET | `/api/client/passes` | Karnety |
| GET | `/api/client/transactions` | Historia |
| GET | `/api/client/rides/schedule` | Harmonogram |

## Struktura

- `src/` — frontend Next.js
- `2026_TAB_13_KORGA-main/2026_TAB_13_KORGA-main/` — backend FastAPI
- `docker-compose.yml` — PostgreSQL + backend
- `src/lib/api/` — klient HTTP (proxy przez Next.js)

**Trasy:** `/` (logowanie), `/register`, `/dashboard` (+ podstrony menu)

## Publikacja (Vercel)

Frontend na Vercel wymaga osobno hostowanego backendu (Railway, Render itd.) i zmiennej `BACKEND_URL` w ustawieniach projektu.

```powershell
npm run build
vercel --prod
```
