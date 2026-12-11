---
title: "Roadmap | PianoLes"
lang: de
---

{% include page-heading.html title="Roadmap" section="roadmap" %}

## Kürzlich abgeschlossen

- **0.25.0** · Die rautenförmige Taktanzeige und die Klickspur beginnen gemeinsam auf Zählzeit eins, auch ohne Einzählen. Visuelle Hilfen lassen sich einzeln oder gemeinsam schalten. Für Elise erklingt langsamer und beginnt mit dem richtigen Auftakt.
- Sicherung und Wiederherstellung umfassen jetzt auch Einstellungen, den Stand der Einführung und optional importierte Musik. Die Schaltfläche zum Schließen der Einführung steht neben den Navigationsschaltflächen.
- **0.24.1** · Bei Anfänger und Leicht gelten Anschläge bis zu 150 ms vor oder nach dem Schlag sowohl in der Wertung als auch in der Timingsauswertung als rechtzeitig.

Sieh dir die [verfügbaren Funktionen](../features/) an.

## Offene Vorhaben

Die Reihenfolge kann sich ändern.

### Gezieltes Üben

- Gespeicherte Belohnungen in Sicherung und Wiederherstellung aufnehmen, sobald PianoLes sie separat speichert.
- Den ersten und letzten Übungstakt selbst wählen und dabei die Handeinstellung beibehalten.
- Einen ausgewählten Abschnitt automatisch wiederholen.
- Vor dem Üben Mikrofon oder MIDI-Verbindung prüfen und anzeigen, welche Noten PianoLes erkennt.

### Persönliche Begleitung und neue Übungsformen

- Adaptive Vorschläge auf weitere Fehlermuster, Übungsphrasen und Handeinstellungen ausweiten.
- Eine tägliche Fünf-Minuten-Übung mit einem Ziel und einem kurzen Rückblick anbieten.
- Nachweisbar weniger Fehler in vergleichbaren Versuchen belohnen.
- Meilensteine belohnen, etwa das erste Spielen mit beiden Händen oder das Erreichen des Originaltempos.
- Kurze Anfängerlektionen mit optionalem Fingersatz für die ersten Übungen anbieten.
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
