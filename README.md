# Ski Lift Ticket — Queue Manager

Frontend aplikacji kolejki narciarskiej: **Next.js**, **Chakra UI**, dane z **mocków** (bez backendu).

## Uruchomienie

```bash
npm install
npm run dev
```

**Jeśli widzisz błąd / białą stronę / 500:**

```bash
npm run dev:clean
```

To zatrzyma stare procesy Node, wyczyści cache i uruchomi serwer na **http://localhost:3000**.

Otwórz [http://localhost:3000](http://localhost:3000).

### Biała strona / ciągłe ładowanie?

1. Zamknij wszystkie okna terminala z `npm run dev`.
2. W PowerShell (w folderze projektu):

```powershell
Get-Process node -ErrorAction SilentlyContinue | Stop-Process -Force
Remove-Item -Recurse -Force .next
npm run dev
```

3. Użyj adresu z terminala (jeśli port 3000 jest zajęty, Next.js poda np. **3001**).
4. Projekt leży w **OneDrive** — sync może spowalniać dev server; jeśli problem wraca, przenieś folder poza OneDrive (np. `C:\dev\SkiLift-Ticket`).

- **Logowanie:** `/`
- **Rejestracja:** `/register`
- **Dashboard klienta:** `/dashboard` (+ 5 podstron w menu bocznym)

## Logowanie (demo)

| Quick login | Email |
|-------------|-------|
| Client | `client@demo.skilift.pl` |
| Employee | `employee@demo.skilift.pl` |
| Manager | `manager@demo.skilift.pl` |
| Guest | `guest@demo.skilift.pl` |

Hasło może być dowolne przy logowaniu emailem z tabeli lub po użyciu przycisków Quick login.

## Rejestracja (mock)

Nowe konta trafiają do `localStorage` (rola `client`). Po rejestracji użytkownik jest od razu zalogowany. Hasła muszą się zgadzać (min. 4 znaki).

## Struktura

- `src/lib/mock/` — dane i logika demo
- `src/context/AuthContext.tsx` — sesja w `sessionStorage`
- `src/components/login/` — ekran logowania z Figmy

## Publikacja w internecie (Vercel — ~5 min)

Dla Next.js **Vercel** jest najszybszy (twórcy Next.js). Netlify też działa, ale wymaga więcej kliknięć.

### Sposób A: Vercel + GitHub (polecany)

1. Załóż konto na [https://vercel.com](https://vercel.com) (można przez GitHub).
2. Wypchnij projekt na GitHub:
   ```powershell
   cd "C:\Users\denis\OneDrive\Pulpit\SkiLift Ticket"
   git init
   git add .
   git commit -m "Initial commit"
   ```
   Utwórz puste repozytorium na GitHub, potem:
   ```powershell
   git remote add origin https://github.com/TWOJ_USER/ski-lift-ticket.git
   git branch -M main
   git push -u origin main
   ```
3. W Vercel: **Add New → Project** → wybierz repozytorium.
4. Ustawienia zostaw domyślne (Framework: Next.js, Build: `npm run build`, Output: automatycznie).
5. **Deploy** — dostaniesz link typu `https://nazwa-projektu.vercel.app`.

Każdy kolejny `git push` na `main` odświeży stronę automatycznie.

### Sposób B: Vercel CLI (bez GitHub)

```powershell
cd "C:\Users\denis\OneDrive\Pulpit\SkiLift Ticket"
npm install -g vercel
vercel login
vercel
```

Odpowiedz na pytania (Enter = domyślne). Na końcu dostaniesz publiczny URL.

Produkcja: `vercel --prod`

### Netlify (alternatywa)

1. [https://app.netlify.com](https://app.netlify.com) → **Add new site** → **Import from Git** (jak wyżej z GitHub).
2. Build command: `npm run build`
3. Publish directory: **zostaw puste** — Netlify wykryje Next.js i użyje własnego adaptera.

Przy problemach z buildem na Netlify często prościej przejść na Vercel.

### Uwagi

- Backend nie jest potrzebny — aplikacja działa na mockach w przeglądarce.
- Dane z rejestracji (`localStorage`) są **tylko w tej przeglądarce** użytkownika — to normalne dla demo.
- Folder w OneDrive czasem spowalnia upload; jeśli deploy się wiesza, skopiuj projekt np. do `C:\dev\SkiLift-Ticket`.
