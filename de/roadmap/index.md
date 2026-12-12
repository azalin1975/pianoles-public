---
title: "Roadmap | PianoLes"
lang: de
---

{% include page-heading.html title="Roadmap" section="roadmap" %}

## Jetzt verfügbar

Version **0.26.1** enthält zehn Anfängerlektionen im Web und auf Android, von Haltung und erster Melodie bis zum Spiel mit beiden Händen. Verdiene drei Lektionsabzeichen und sichere sie zusammen mit deinem Lernfortschritt. Nach einer Spielübung siehst du deine Punktzahl und Zusammenfassung. Für den Abschluss brauchst du mindestens Bronze (50 %). Sieh dir die [verfügbaren Funktionen](../features/) an.

## Für eine kommende Version vorbereitet

- **Noten lesen lernen.** Beginne mit fallenden Noten. Ordne in Lektion 5 die Noten C, D und E den Tasten zu und lies die bekannte Melodie aus Lektion 3 in deinem Tempo. Übe in Lektion 8 F und G und eine geschriebene Pause, bevor du eine kurze neue Melodie vom Blatt spielst.
- **Hilfe bei Lektionsprüfungen.** Nach drei erfolglosen abgeschlossenen Versuchen bei derselben Prüfung erhältst du einen gezielten Tipp. Öffne den empfohlenen Lektionsschritt oder versuche es erneut.
- Auf der Lektionsschaltfläche steht die beste Medaille je Übung links neben dem Platz für das Häkchen. Die Sammlung zeigt ein Abzeichen mit Titel erst nach dem Freischalten. Bis dahin bleibt der Platz leer. **Rekorde und Medaillen** zeigt nur Ergebnisse ab 50 %.

## Offene Vorhaben

Die Reihenfolge kann sich ändern.

### Gezieltes Üben

- Den ersten und letzten Übungstakt selbst wählen und dabei die Handeinstellung beibehalten.
- Einen ausgewählten Abschnitt automatisch wiederholen.
- Vor dem Üben Mikrofon oder MIDI-Verbindung prüfen und anzeigen, welche Noten PianoLes erkennt.

### Persönliche Begleitung und neue Übungsformen

- Adaptive Vorschläge auf weitere Fehlermuster, Übungsphrasen und Handeinstellungen ausweiten.
- Eine tägliche Fünf-Minuten-Übung mit einem Ziel und einem kurzen Rückblick anbieten.
- Nachweisbar weniger Fehler in vergleichbaren Versuchen belohnen.
- Weitere Übungsmeilensteine belohnen, etwa zum ersten Mal ein Katalogstück mit beiden Händen oder im Originaltempo zu spielen.
- Die vorhandenen Fingersatzvorschläge je Übungsstimme und Hand auf Spielbarkeit und pädagogischen Nutzen prüfen.

### Vertiefung

- Optionalen Fingersatz für Katalogstücke ohne Fingersatz anbieten, abgestimmt auf Übungsstimme und Handeinstellung.
- Einen freiwilligen Einstiegstest für Notengenauigkeit, Rhythmus und Koordination beider Hände anbieten.
- Die Schwellenwerte für das Spielniveau mit echten Übungsverläufen und verschiedenen Eingabemethoden kalibrieren.
- Das Tempo nach mehreren gelungenen Wiederholungen auf Wunsch automatisch erhöhen und das Zurückschalten ermöglichen.
- Bereits beherrschte Passagen nach einigen Tagen erneut anbieten, um zu sehen, was im Gedächtnis geblieben ist.
- Benachbarte Abschnitte gemeinsam üben und dabei auf den Übergang achten.
- Aus wiederkehrenden Fehlern kurze, gezielte Übungen machen.
- Hinweise in vertrauten Passagen schrittweise reduzieren und jederzeit wieder einschaltbar machen.
- Eigenständige Übungen für Blattspiel, Rhythmus, Gehörbildung, weitere Tonleitern und Arpeggien anbieten.

### Android-Wartung

Der Android-Code für die Zurück-Navigation, das Fensterlayout, die Barrierefreiheit und MIDI wurde aktualisiert.

- Das Verhalten auf der ältesten unterstützten und einer aktuellen Android-Version prüfen.

### Weitere Plattformen

- Eine Version von PianoLes für iPhone und iPad (iOS und iPadOS) entwickeln.

### Erste Veröffentlichung bei Google Play

Die [Datenschutzerklärung](../privacy/) ist veröffentlicht und in der App verlinkt. Die Grafiken für den Store-Eintrag sind vorbereitet. Das signierte Android App Bundle für 0.25.0 wurde lokal erstellt. Die erste Veröffentlichung bei Google Play steht noch aus.

- Aktuelle Play-Anforderungen prüfen und eine Neuinstallation unter Android 16 sowie unter der ältesten unterstützten Version testen.
- Den Uploadschlüssel und Play App Signing in der Play Console prüfen und den Umstieg für bestehende APK-Nutzende vorbereiten.
- Den Link zur Datenschutzerklärung im Store-Eintrag ergänzen oder prüfen und die Angaben im Store abschließen.
- Musikrechte für die Vertriebsländer und Quellenangaben in der Veröffentlichung prüfen.
- Entwicklerkonto, Store-Eintrag und Produktionszugang abschließen und über die Vertriebsform entscheiden.

## Versionsgeschichte

Alle in der Projektgeschichte dokumentierten Versionen, einschließlich Test- und Vorbereitungsversionen. Sieh dir die [verfügbaren Funktionen](../features/) an.

| Version | Abgeschlossene Änderungen |
| --- | --- |
| 0.26.1 | Spielübungen zeigen zuerst die Punktzahl und Zusammenfassung. Nach dem Schließen kehrst du zu den Klavierlektionen zurück. Für den Abschluss brauchst du sowohl bei Spiel mit als auch bei Spiel selbst mindestens Bronze (50 %). In Lektion 8 und 10 musst du außerdem die jeweilige Prüfung bestehen. |
| 0.26.0 | Zehn Anfängerlektionen mit Klavierübungen, Hörbeispielen und Übungen zum Blattspiel und zum Spiel mit beiden Händen. Die drei Abzeichen werden nacheinander freigeschaltet. Die Klavierlektionen zeigen das höchste Abzeichen, die Übungsdaten die ganze Sammlung. Sicherungen enthalten Abzeichen, abgeschlossene Lektionen und gespeicherte Schritte. |
| 0.25.0 | Rautenförmige Taktanzeige und Klickspur beginnen auch ohne Einzählen gemeinsam auf Zählzeit eins. Visuelle Hilfen lassen sich einzeln oder gemeinsam schalten. Für Elise erklingt langsamer und mit richtigem Auftakt. Sicherungen enthalten Einstellungen, Einführungsfortschritt und optional importierte Musik. Einführung und Android-APIs wurden aktualisiert. |
| 0.24.1 | Bei Anfänger und Leicht gilt für Wertung und Timingauswertung eine Toleranz von ±150 ms. |
| 0.24.0 | Neu eingestufte Stücke, sechs eigene leichte Stücke, optionales Metronom und Hinweise für Anschlag, Halten und Loslassen. |
| 0.23.2 | Übersichtlichere Spielniveau-Berichte in den Übungsdaten. |
| 0.23.1 | Klarerer Fingersatz und verbessertes Üben im Tempo mit Mikrofon. |
| 0.23.0 | Spielniveaueinschätzung in den Übungsdaten und optionaler Fingersatz für ausgewählte Übungsstimmen. |
| 0.22.1 | Breitere Fokustasten, Tonleitern auf der passenden Seite breiter Klaviaturen und eine größere Übungsschaltfläche im Querformat. |
| 0.22.0 | Üben mit Live-USB-MIDI im Web und unter Android, neues Einstellungsmenü und erweiterte Einführung. |
| 0.21.1 | Anfängertonleitern in C-, G- und F-Dur mit Übungsabschnitten und Fingersatz. |
| 0.21.0 | Adaptive Übungen für wiederkehrend schwierige Übergänge mit erneutem Versuch und einstellbarem Tempo. |
| 0.20.0 | Die Übungsdaten erhielten Fortschrittsdiagramme zu Wertung, Aktivität und Timing. |
| 0.19.4 | Die Offline-Aktivierung entfiel in beiden Android-Builds. Die App verlinkt auf die Datenschutzerklärung. |
| 0.19.3 | Vorbereitung für Google Play mit Android-API 36, separatem Play-Build und Werkzeugen für Signierung und Datenschutzerklärung. |
| 0.19.2 | Abgeschlossene Versuche im Modus „Im Takt spielen“ zählen für persönliche Rekorde. |
| 0.19.1 | Feste Übungstasten und ein Mindestumfang der Klaviatur, der sich der Bildschirmbreite anpasst. |
| 0.19.0 | Fünf Oberflächensprachen, übersetzte Übungsabschnitte und Menüverbesserungen. Das frühe iOS-Projekt wurde entfernt. |
| 0.18.3 | Einheitliche PianoLes-Dialoge in der nativen Android-App. |
| 0.18.2 | Persönliche Übungsrekorde wurden in Sicherung und Wiederherstellung aufgenommen. |
| 0.18.1 | Die Dialoge der Übungsdaten wurden im Web und unter Android angeglichen. |
| 0.18.0 | Lokaler Übungsverlauf im Web und unter Android mit Import und Export. |
| 0.17.2 | Ausblendende goldene Hinweise auf kommende Noten im Web und unter Android. |
| 0.17.1 | Die Android-Einführung erhielt das Design der Webversion. |
| 0.17.0 | Interaktive Einführung beim ersten Start im Web und unter Android. |
| 0.16.0 | Notenansicht für den gesamten Katalog. |
| 0.15.0 | Notenansicht für Anfängerstücke. |
| 0.14.1 | Verbesserte Stückauswahl und besser lesbare Notennamen. |
| 0.14.0 | Lange Noten klingen bis zum notierten Ende. Fallende Noten und Bibliothek wurden verbessert, einschließlich Löschen importierter Musik. |
| 0.13.0 | Dauerhafte lokale Musikbibliothek mit MIDI-Import und alphabetischer Sortierung pro Schwierigkeitsgrad. |
| 0.12.0 | Stück- und Abschnittsauswahl auf dem Übungsbildschirm, erweiterter Katalog und klarere Übungsrückmeldungen. |
| 0.11.0 | Einzählen, Spielen im Takt und Timingrückmeldung beim Üben. |
| 0.10.3 | Korrigierte Wiedergabe- und Mikrofonsymbole unter Android. |
| 0.10.2 | Bedienungssymbole aus Font Awesome und weiterhin die ursprünglichen Medaillengrafiken. |
| 0.10.1 | Verbesserte Wiedergabe- und Lautstärkebedienung unter Android. |
| 0.10.0 | Native Android-Lektionen sowie Punktzahlen, persönliche Rekorde und Medaillen im Web und unter Android. |
| 0.10.0-alpha.4 | Verbesserte native Klaviaturrückmeldung, Bildschirmdrehung und Speicherung des gewählten Übungsmodus. |
| 0.10.0-alpha.3 | Das native Android-Lektionslayout wurde an die Weboberfläche angeglichen. |
| 0.10.0-alpha.2 | Native Android-Umstellung mit gemeinsamem Katalog, Zweihand- und Gesamtpartien sowie Übungsabschnitten. |
| 0.10.0-alpha | Erster nativer Android-Prototyp für Klavierlektionen. |
| 0.9.23 | Überarbeiteter Lektions- und Audiocode, stabilerer Mikrofonstart und automatisierte Integrationstests. |
| 0.9.22 | Kürzere Aktivierungscodes, kopierbare Registrierungsdaten und separater Android-Aktivierungsstart. |
| 0.9.21 | Webcode wurde in Module aufgeteilt und minimierte Mobilbundles wurden automatisch erstellt. |
| 0.9.20 | Dauerhafte Offline-Aktivierung für Android. |
| 0.9.19 | Mehrere Bildschirmtasten gleichzeitig spielen. |
| 0.9.18 | Wiedergabesteuerung mittig in der Kopfleiste im Querformat. |
| 0.9.17 | Üben mit Bildschirmtasten und verbesserter Touch-Bedienung. |
| 0.9.16 | Verbesserte Audiowiedergabe und Akkorderkennung. |
| 0.9.15 | Einstellbares Tempo, Übungsabschnitte für neun Anfängerstücke und breitere Tasten mit Klaviaturfokus. |
| 0.9.14 | Separate Partiturdateien und Platz für die Android-Statusleiste. Das blaue Aufleuchten der Tasten wurde entfernt. |
| 0.9.13 | Bildschirmklavier mit Maus und Berührung spielbar, mit PianoLes-Startsymbol auf Android. |
| 0.9.12 | Lautstärkeregler, Stummschaltung und gespeicherte Einstellungen. |
| 0.9.8 | Neues Erscheinungsbild und neue Bildschirmaufteilung. |
| 0.9.7 | 31 klassische Stücke ergänzt, dazu Gesamtpartie, verbesserte Begleitung und schaltbare Notennamen. |
| 0.7 | Erste dokumentierte Version mit 30 Stücken, Mikrofonübung, Hörmodus und WAV- oder MP3-Import. Die frühen Android- und iOS-Apps teilten die Weboberfläche. |
