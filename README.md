# UI Theme Selection

Week 9 assignment — a small React app where the user picks a **theme**
(light / dark) and a **language** (EN / TH). The whole app updates instantly and
the settings survive a page refresh via `localStorage`.

## Run it

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## How it works

### `src/context/SettingsContext.jsx`

A React context + provider holding the settings state:

| value            | description                              |
| ---------------- | ---------------------------------------- |
| `theme`          | `"light"` or `"dark"`                    |
| `language`       | `"en"` or `"th"`                         |
| `setTheme()`     | change the theme                         |
| `setLanguage()`  | change the language                      |
| `resetSettings()`| back to defaults (`light` / `en`)        |

- **Load:** `useState(loadSettings)` reads `localStorage["app-settings"]` once,
  before the first render, so there is no flash of the wrong theme. Missing key,
  broken JSON or unknown values fall back to the defaults.
- **Save:** a `useEffect` on `[settings]` writes `JSON.stringify(settings)` back
  to the same key on every change.
- The effect also sets `data-theme` and `lang` on `<html>`, which is what flips
  the CSS variables in `src/index.css`.

`useSettings()` is the hook components use; it throws if used outside the
provider.

### Components

1. **`Header`** — title in the selected language (EN: *Welcome*, TH: *ยินดีต้อนรับ*).
2. **`SettingsPanel`** — theme buttons, language buttons, and a reset button.
   The active option is highlighted and marked with `aria-pressed`.
3. **`PreviewCard`** — current theme, current language, and a sample message
   (EN: *This is your preference preview.* / TH: *นี่คือหน้าตัวอย่างการตั้งค่า*).

All UI strings live in `src/translations.js`, keyed by language.

## Checking persistence

1. Switch to **Dark** + **TH**.
2. Refresh the page — it comes back dark and Thai.
3. DevTools → Application → Local Storage shows
   `app-settings: {"theme":"dark","language":"th"}`.
4. **Reset** puts it back to `{"theme":"light","language":"en"}`.
