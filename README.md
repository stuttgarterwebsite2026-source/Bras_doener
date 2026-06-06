# BRA'S – Website (Vorschau)

One-Page-Website für **BRA'S – Imbiss · Restaurant · Bar** in Böblingen.
Reines HTML/CSS/JS (kein Build-Schritt nötig), zweisprachig (DE/EN),
mit Live-Öffnungsstatus, echter Speisekarte, Cookie-Banner sowie
Impressum & Datenschutz.

## Ordnerstruktur

```
Bra's/
├── index.html              # Die komplette Seite
├── README.md
├── assets/
│   ├── css/
│   │   └── styles.css      # Gesamtes Design (Dark + Rot/Amber)
│   ├── js/
│   │   ├── menu-data.js    # ECHTE Speisekarte (hier Preise/Gerichte ändern)
│   │   ├── translations.js # Alle Texte DE/EN + Öffnungszeiten + Rechtstexte
│   │   └── main.js         # Logik (Sprache, Menü, Live-Status, Menüs, Cookies)
│   └── img/
│       └── logo.png        # Logo (aus /logo übernommen)
├── logo/                   # Original-Logo
└── Menu/                   # Original-Fotos der Speisekarte
```

## Lokal starten

Einfach `index.html` im Browser öffnen – fertig.

Empfohlen (für korrektes Laden der Skripte) ein kleiner lokaler Server:

```bash
# im Projektordner
python3 -m http.server 8000
# dann im Browser öffnen:
# http://localhost:8000
```

## Was kann der Kunde leicht anpassen?

- **Gerichte & Preise:** `assets/js/menu-data.js`
- **Texte (DE/EN), Öffnungszeiten, Impressum/Datenschutz:** `assets/js/translations.js`
- **Farben/Design:** Variablen oben in `assets/css/styles.css` (`:root`)
- **Food-Bilder:** `src`-URLs in `index.html` (Hero & Galerie) austauschen
- **Logo:** `assets/img/logo.png` ersetzen

## Noch zu ergänzen (Platzhalter)

- **Impressum:** `[VOLLSTÄNDIGER NAME / FIRMA]`, `[INHABER]`, `[E-MAIL-ADRESSE]`,
  ggf. `[USt-IdNr.]` in `assets/js/translations.js`.
- **Datenschutz:** Verantwortlicher, Hosting-Anbieter, E-Mail.
- **Menü:** Eine Pide-Preisangabe ist mit `[bitte prüfen]` markiert
  (Spinat, Käse und Ei) – auf der Originalkarte gegenprüfen.

## Hinweise

- **Live-Öffnungsstatus** berücksichtigt Öffnung über Mitternacht (Mo–Do bis 02:00,
  Fr bis 00:00) und die durchgehende 24-Stunden-Öffnung am Wochenende.
  Er basiert auf der lokalen Uhrzeit des Besucher-Geräts.
- **Sprache** wird im `localStorage` gespeichert (`bras_lang`).
- **Cookie-Auswahl** wird im `localStorage` gespeichert (`bras_cookie_consent`).
