# Heizung – Handy-Ansicht für das Siemens Desigo Touch Panel

Eine handyfreundliche Oberfläche (Kacheln, Zeitplan, Verlauf, Kurz heizen) für die Web-Oberfläche des
Siemens Desigo Touch Panels unter **http://192.168.1.199/panel/** (nur im Heimnetz erreichbar).

Die App ist ein Overlay: Sie legt sich über die Siemens-Seite und bedient im Hintergrund die echte
Siemens-Oberfläche (liest Widgets, klickt Räume und Dialoge). Es gibt **keinen eigenen Server** und
keine Abhängigkeit von einer KI. Alles läuft im Browser bzw. in der Android-App.

> Wichtig: Nur das Panel **.199** verwenden. Das Panel **.200** gehört nicht dazu und darf nicht verändert werden.

## Dateien

| Datei | Zweck |
|---|---|
| `app.js` | Die gesamte App (CSS und JavaScript in einer Datei). Versionsnummer in `var VER=…` |
| `CLAUDE.md` | Arbeitsregeln und aktueller Stand für Claude Code |
| `heizung.js` | Kleiner Lader für das Chrome-Lesezeichen. Lädt `app.js` immer ohne Browser-Cache |
| `android/` | Android-App (WebView). Öffnet das Panel, lädt `app.js`, Zurück-Taste bedient die App |
| `android/…/Ble.java` | Bluetooth für die LED-Leisten („Licht“ in der App) |
| `.github/workflows/android.yml` | Baut die APK automatisch bei Änderungen in `android/` und veröffentlicht sie unter dem Release-Tag `app` |

APK-Download: https://github.com/PapaBuba/Heizung/releases/download/app/heizung.apk

## So kommen Änderungen auf das Handy

1. `app.js` ändern und **`var VER=` um 1 erhöhen** (wichtig, sonst merkt die App das Update nicht).
2. Auf `main` committen.
3. jsDelivr-Cache leeren: https://purge.jsdelivr.net/gh/PapaBuba/Heizung@main/app.js
4. Prüfen, dass https://cdn.jsdelivr.net/gh/PapaBuba/Heizung@main/app.js die neue Version liefert
   (kann trotz Purge manchmal etwas dauern; zum Testen geht auch `@<commit-sha>` statt `@main`).

Die Android-App vergleicht beim Öffnen (und alle 30 Minuten) ihre `VER` mit der Online-Version und lädt
sich beim nächsten Öffnen selbst neu. Die aktuelle Version steht unten auf der Startseite.
Die APK muss nur neu installiert werden, wenn sich etwas in `android/` ändert.

## Starten ohne App (Chrome-Lesezeichen)

Als Lesezeichen-Adresse speichern und auf der Panel-Seite aufrufen
(Chrome auf Android: Lesezeichen-Namen in die Adressleiste tippen und den Vorschlag antippen):

```
javascript:(function(){var d=document,b=d.createElement('div');b.textContent='Heizung wird geladen ...';b.style.cssText='position:fixed;left:10px;right:10px;top:10px;z-index:2147483647;background:black;color:white;font:bold 18px sans-serif;padding:16px;border-radius:12px';d.body.appendChild(b);var s=d.createElement('script');s.src='https://cdn.jsdelivr.net/gh/PapaBuba/Heizung@main/heizung.js';s.onload=function(){b.remove()};s.onerror=function(){b.textContent='Heizung: Laden fehlgeschlagen'};d.body.appendChild(s)})()
```

## Aufbau von app.js

- **CSS:** String `css` am Anfang.
- **Konfiguration:**
  - `MAP` ordnet jedem Raum seine Heizgeräte zu.
  - `ORDER` ist die Standard-Reihenfolge der Räume.
  - `NM` enthält die Anzeigenamen, `RC` die Standardfarben der Räume.
  - `DNM` benennt Geräte um, `HIDE` blendet Räume aus.
  - `cnm`/`cord` legen Namen und Reihenfolge der Info-Kacheln fest.
- **Siemens auslesen:** `widgets()` liest `.pvwidget > .info-node`. Typen: `L` = Raum-Link, `C` = schaltbar, `R` = Anzeige.
- **Ansichten:** `mainView`, `roomView` und `planView` (Zeitplan). `tick()` rendert alle 400 ms neu.
- **Aktionen:**
  - `switchRoom` für An, Aus und Automatik
  - `startBoost`/`stopBoost` für „Kurz heizen“, umgesetzt als Kalender-Ausnahme
  - `openEditor` für Zeitplan-Änderungen über mehrere Tage
  - Eingangslicht
  - `switchFan` für den Lüfter (nur An/Aus, letzte Kachel bei den Geräten). `fanIn()` erkennt ihn am Namen (`FANR`), der Fundort steht in `hz2_fan`.
  - `cmd` wartet auf Bedingungen statt auf feste Zeiten. `confirmed` meldet erst Erfolg, wenn die Anlage den neuen Zustand selbst anzeigt, sonst erscheint eine Fehlermeldung.
- **Login:** `hookLogin` merkt sich den Zugang, den der Nutzer selbst eingibt. `doLogin` meldet später automatisch an.
- **Verlauf:**
  - Abruf über `jQuery.ba.webServiceClient.getTrendLog` mit den Trend-IDs aus `TRM` (Präfix `35652609:`).
  - Zuerst `refreshLogBuffer:true`, danach `false`.
  - Zeitstempel sind Ortszeit, kodiert als UTC.
- **Heizstatus:**
  - Die Übersicht liefert für einige Räume nur die Zeitplan-Stufe (z. B. „Komfort“), nicht den Zustand des Heizpanels.
  - `crawl()` öffnet diese Räume kurz im Hintergrund, beim Start und jede Minute, und liest die echten Werte.
  - Ergebnis im Cache `hz2_hs`, Protokoll in `hz2_cl`.
- **Aktualisieren:**
  - `refresh()` lädt die aktuelle Ansicht neu (Übersicht: `crawl(true)` ohne Cache, Werte erscheinen Raum für Raum).
  - Auslöser: von oben nach unten ziehen (Hinweis `#hz2-ptr`) oder Rückkehr in die App nach mehr als 15 s im Hintergrund.
- **Zeitplan speichern:** `ovl()` sucht je Tag die bearbeitete und alle überschneidenden Heizzeiten. Die werden zuerst gelöscht, dann wird die neue Zeit eingetragen. Die Anlage selbst füllt neue Zeiten sonst nur in freie Lücken.
- **Tag kopieren:** `openCopy` wählt die Zieltage, `copyDay` überträgt Tag für Tag, `setDay` ersetzt alle Zeiten eines Tages und wartet auf die Bestätigung der Anlage. Bereits gleiche Tage werden übersprungen. Scheitert ein Tag, werden seine alten Zeiten wieder eingetragen und der Vorgang bricht mit einer Meldung ab.
- **Anordnen:**
  - Kachel lange drücken schaltet den Modus „Anordnen“ ein, danach lassen sich Kacheln ziehen (Pointer Events, `touch-action:none`).
  - Die Reihenfolge steht in `hz2_ord`.
- **Farben:** In der Raumansicht „Farbe ändern“ mit 12 Farben (`SWS`). Gespeichert in `hz2_col`.
- **Ansicht am Handy:** Die Siemens-Seite ist 1024 px breit. Deshalb setzt die App `body{position:fixed}` und `minimum-scale=1` im Viewport.

## Am Gerät gespeichert (localStorage, nicht im Repo)

`hz2_login` (Zugangsdaten, unverschlüsselt), `hz2_img` (Raumbilder), `hz2_ord` (Reihenfolge),
`hz2_col` (Farben), `hz2_hs` (Heizstatus-Cache), `hz2_boost` (Kurz heizen), `hz2_fan` (Fundort und Zustand des Lüfters), `hz2_cl` (Protokoll der Hintergrundabfrage).

## Regeln für Änderungen

- Das Repo ist **öffentlich**: keine Passwörter, keine Fotos und keine persönlichen Daten hineinschreiben.
  Bilder bleiben nur am Gerät.
- An der Heizungsanlage nur lesend testen. Schalten erst nach Zustimmung des Nutzers.
- Vor jedem Commit: Syntax prüfen (`node --check app.js`, siehe auch CLAUDE.md), `VER` erhöhen, nach dem Commit jsDelivr purgen.
- Testen am echten Panel: Seite im Browser öffnen, anmelden, Overlay per Lesezeichen laden.

## Offene Punkte

- **Fernzugriff über das Handynetz:** Geplant ist Tailscale. Ein MacBook zu Hause dient als Subnet-Router für `192.168.1.0/24`, am Handy läuft die Tailscale-App. Noch nicht eingerichtet.
- **Offline-Kopie der App:** Damit sie auch ohne Internet startet. Dafür ist ein APK-Update nötig.
