# CLAUDE.md – Hinweise für Claude Code

Lies zuerst die README.md. Dort steht, wie die App aufgebaut ist und wie Updates aufs Handy kommen.

## Regeln

- Antworte auf **Deutsch**, einfach und ohne Fachjargon.
- **Passwörter, Zugangsdaten und Codes** gibt der Nutzer immer selbst ein. Nie ins Repo schreiben, nie in den Chat zurückgeben.
- Das Repo ist **öffentlich**: keine Passwörter, Fotos, E-Mail-Adressen oder anderen persönlichen Daten committen.
- **Nur das Panel 192.168.1.199** verwenden. Das Panel **.200** gehört nicht dazu und wird nie verändert.
- An der Heizungsanlage **nur lesend testen**. Schalten, Zeitpläne ändern oder Ausnahmen anlegen nur nach ausdrücklicher Zustimmung des Nutzers.

## Ablauf für ein Update

1. `app.js` ändern und `var VER=` um 1 erhöhen.
2. Syntax prüfen: `node --check app.js`. Ohne Node geht auf dem Mac auch:
   `/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc -e "new Function(readFile('app.js'));print('OK')"`
3. Commit auf `main` und `git push`.
4. jsDelivr leeren: https://purge.jsdelivr.net/gh/PapaBuba/Heizung@main/app.js
5. Prüfen, dass https://cdn.jsdelivr.net/gh/PapaBuba/Heizung@main/app.js die neue `VER` liefert.
6. Dem Nutzer sagen: App einmal aus den offenen Apps wegwischen und neu öffnen, unten steht dann die neue Version.

Die APK muss nur neu gebaut werden, wenn sich etwas in `android/` ändert (passiert automatisch über GitHub Actions).

## Stand

- **Neues App-Symbol + APK:** „Glashaus auf Blau-Violett“ (vom Nutzer gewählt), `res/drawable/ic_launcher.xml` mit `ic_bg.xml` und `ic_fg.xml`. Wird erst durch Neuinstallation sichtbar.
- **Version 33:** Optik nach Ahsans Vorgabe aus dem Agenten-Büro (nur Aussehen): Inter 400, Milchglas-Karten, Leuchten, grauer Verlauf; Dunkel = helle Seite umgekehrt (`filter: invert` auf `html`). Farbstimmung und Regler „Leuchten“/„Milchglas“ unten (`hz2_look`). Nur nachgestellt getestet.
- **Version 32:** Neue Optik (Farbverlauf, Milchglas, Leuchten; Vorlage Agentenbüro-Design aus dem CRM) hell und dunkel. Ein/Aus-Zeichen als SVG (das Zeichen ⏻ fehlt auf dem S24). 30 Farben in zwei Reihen zum Wischen (nur duoCo). Nur nachgestellt getestet.
- **Version 31:** Hauswerte (Heizleistung usw.) stehen ganz oben, darunter mit Abstand „Licht“ (Nutzerwunsch). Ein/Aus-Knöpfe beim Licht orange statt schwarz.
- **Version 30:** Licht als Kacheln ganz oben, je Leiste eine eigene Seite mit dickem 1-%-Regler (sendet beim Ziehen) und Namensfeld. Zeitplan-Kachel unten, im Zeitplan Raumwechsel durch Wischen. Gerätekacheln dreispaltig. Hinweise (auch Fehler) klein und verschwinden selbst (Nutzerwunsch). Nur nachgestellt getestet.
- **Version 29 + neue APK:** Bereich „Licht“ für LED-Leisten über Bluetooth (nur in der Android-App, `android/.../Ble.java`, Befehle in `app.js`, gespeichert in `hz2_leds`). Typen: `bx` = BanlanX SP642E, `elk` = duoCo Strip. Noch nicht an echten LEDs getestet. Achtung: Die APK wird bei jedem Bau neu signiert (Debug-Schlüssel), zum Aktualisieren muss die alte App deinstalliert werden.
- **Version 28:** Vor jedem „Kurz heizen“ werden abgelaufene Einmal-Ausnahmen dieses Raums automatisch gelöscht (vom Nutzer so gewünscht; am echten Panel lagen 48 davon und der Kalender war voll).
- **Version 27:** Fehlercode 14 bedeutet: Ausnahme-Kalender der Anlage voll (am echten Panel beim „Kurz heizen“ aufgetreten). Im Zeitplan gibt es dafür „Alte Ausnahmen löschen“ (nur abgelaufene Einmal-Ausnahmen, mit Rückfrage). Nur an einer nachgestellten Anlage getestet. Außerdem: Fehler in Klartext, bleiben bis zum Antippen stehen; „Kurz heizen“ direkt auf den Raumkacheln; Hell/Dunkel/Automatisch unten (`hz2_theme`; in der Android-App folgt „Automatisch“ dem Handy nicht, weil die APK ein helles Design vorgibt); „Original“-Knopf unten.
- **Version 26:** „Kurz heizen“ meldet erst Erfolg, wenn die Anlage die Ausnahme selbst zeigt, sonst erscheint eine Fehlermeldung. Nur an einer nachgestellten Anlage getestet, nicht am echten Panel.
- **Version 25:** Im Zeitplan hat jeder Tag einen Knopf „Kopieren“: Der ganze Tag wird auf gewählte Tage übertragen und ersetzt dort alle Zeiten. Nur an einer nachgestellten Anlage getestet, nicht am echten Panel.
- **Version 24:** Lüfter ist eine normale Gerätekachel, immer an letzter Stelle. Unten steht nach einem Befehl, wie lange die einzelnen Schritte gedauert haben.
- **Version 23:** Lüfter-Kachel (An/Aus) ganz unten. Befehle, Zeitplan und Aktualisierung ohne feste Wartezeiten. Erfolg erst nach Bestätigung durch die Anlage. Nur an einer nachgestellten Anlage getestet, nicht am echten Panel. Der Lüfter wird am echten Panel erkannt.
- **Version 22:** Zeitplan ersetzt beim Speichern die bearbeitete und alle überschneidenden Zeiten (je Tag), Aktualisieren durch Ziehen von oben nach unten, automatisches Aktualisieren nach mehr als 15 s im Hintergrund.
- Version 22 wurde nicht am echten Panel getestet (Panel war nicht erreichbar). Beim nächsten Mal im Heimnetz prüfen.

## Offene Punkte

- **Fernzugriff übers Handynetz mit Tailscale:** Das MacBook zu Hause soll Subnet-Router für `192.168.1.0/24` werden (Tailscale aus dem App Store, „Beim Anmelden starten“, Route per Terminal freigeben, Freigabe auf login.tailscale.com). Am Handy die Tailscale-App mit demselben Konto. Mac am Strom, Deckel offen, Ruhezustand am Netzteil aus.
- **Offline-Kopie der App**, damit sie ohne Internet startet. Braucht ein APK-Update.
