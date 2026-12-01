---
title: "APEX Anwendungen importieren und exportieren mit Hilfe des SQL Developers"
pubDate: 2015-02-20
author: "Tobias Arnhold"
description: "Wussten Sie das der Oracle SQL Developer eine sehr gute APEX Integration bietet? Ich möchte dies Anhand der Import und Export Fähigkeit näher demonstrieren."
tags: ["apex", "sql developer", "apex issues", "development tools"]
source: "https://apex-at-work.blogspot.com/2015/02/apex-anwendung-importen-und-exportieren.html"
lang: "de"
---

Wussten Sie das der Oracle SQL Developer eine sehr gute APEX Integration bietet? Ich möchte dies Anhand der Import und Export Fähigkeit näher demonstrieren.

Im SQL Developer gibt es im Navigationsmenü neben den üblichen Verdächtigen (Tabellen, Funktionen, Triggern, ...) auch einen Punkt Namens: Application Express
Wenn Sie diesen öffnen, dann sehen Sie alle installierten APEX Anwendungen die auf das Schema referenziert sind.

**Export**  
Über die Rechte Maustaste > Schnell-DDL > In Datei schreiben... können Sie die Anwendung exportieren.

![SQL Developer: Kontextmenü einer APEX-Anwendung mit Schnell-DDL, In Datei speichern](/blog/apex-anwendung-importen-und-exportieren/bild-1.webp)

**Import**  
Rechte Maustaste auf Application Express, anschließend "Anwendung importieren..." auswählen.

![SQL Developer: Kontextmenü von Application Express mit dem Eintrag Anwendung importieren](/blog/apex-anwendung-importen-und-exportieren/bild-2.webp)

Natürlich können Sie auch im SQL Developer alle Installations-Optionen wie in APEX mitgeben.

![Importdialog Schritt 2 von 3 mit Workspace, Anwendungsname und Anwendungs-ID](/blog/apex-anwendung-importen-und-exportieren/bild-3.webp)

Und nun kommt etwas Neues!  
Wenn die Installation gestartet ist, dann können Sie die komplette Installation im Log nachverfolgen.

![Installationslog und Meldung: Anwendung erfolgreich importiert](/blog/apex-anwendung-importen-und-exportieren/bild-4.webp)

Diese Info hat mir schon einmal mehrere Stunden Suche gespart. Denn falls Sie es hin bekommen eine APEX Anwendung zu zerstören, so dass der Import nicht mehr funktioniert. Können Sie mit Hilfe des SQL Developer's die genaue Stelle des Fehlers herausfinden und anschließend die Anwendung korrigieren und erneut exportieren.
