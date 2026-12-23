---
title: "Roadmap | PianoLes"
lang: de
---

{% include page-heading.html title="Roadmap" section="roadmap" %}

## Offene Vorhaben

Die Reihenfolge kann sich ändern.

### Persönliche Begleitung und neue Übungsformen

- Adaptive Vorschläge auf weitere Fehlermuster, Übungsphrasen und Handeinstellungen ausweiten.
- Für jeden Versuch festhalten, welche Hilfen eingeschaltet waren, etwa Notennamen oder fallende Noten, und Tempostufen von 60 % bis 90 % ergänzen.
- Eine tägliche Übung von etwa fünf Minuten anbieten, die früher geübte, schwierige und neue Passagen abwechselt und mit einem kurzen Rückblick endet.
- Hilfen in vertrauten Passagen Schritt für Schritt reduzieren, mit einem Versuch ohne Hilfe zum Abschluss. Hinweise lassen sich jederzeit wieder einschalten.
- Weiterführende Lektionen zu Rhythmus und Klang anbieten: Sechzehntel und Triolen, 6/8-Takt, Auftakt und Synkopen, das rechte Pedal und das Hervorheben der Melodie.
- Zwei eigenständige Lektionen zum sinnvollen Üben anbieten: ein Stück vor dem Spielen ansehen und mit einem Plan üben.
- Die vorhandenen Fingersatzvorschläge je Übungsstimme und Hand auf Spielbarkeit und pädagogischen Nutzen prüfen.

### Vertiefung

- Optionalen Fingersatz für Katalogstücke ohne Fingersatz anbieten, abgestimmt auf Übungsstimme und Handeinstellung.
- Einen freiwilligen Einstiegstest für Notengenauigkeit, Rhythmus und Koordination beider Hände anbieten.
- Die Schwellenwerte für das Spielniveau mit echten Übungsverläufen und verschiedenen Eingabemethoden kalibrieren.
- Das Tempo nach mehreren gelungenen Wiederholungen auf Wunsch automatisch erhöhen und das Zurückschalten ermöglichen.
- Benachbarte Abschnitte gemeinsam üben und dabei auf den Übergang achten.
- Aus wiederkehrenden Fehlern kurze, gezielte Übungen machen.
- Eigenständige Übungen für Blattspiel, Rhythmus, Gehörbildung, weitere Tonleitern und Arpeggien anbieten.

### Android-Wartung

- Veraltete Android-Komponenten für die Zurück-Taste, das Bildschirmlayout, die Bedienungshilfen und MIDI ersetzen.
- Das Verhalten auf der ältesten unterstützten und einer aktuellen Android-Version prüfen.
- Eine Neuinstallation über Google Play testen.
- Bei Updates die Google Play-Anforderungen, Datenschutzangaben, Musikrechte und Quellenangaben prüfen.

### Weitere Plattformen

- Eine Version von PianoLes für iPhone und iPad (iOS und iPadOS) entwickeln.

## Umgesetzt

- Vor dem Üben unter **Menü → Eingabe prüfen** sehen, welche Töne PianoLes über das Mikrofon oder USB-MIDI erkennt.
- In jedem Katalogstück den ersten und letzten Takt selbst wählen und diesen Abschnitt automatisch wiederholen. Die Handeinstellung bleibt dabei erhalten.
- In PianoLes 0.27.3 für Google Play hat R8 die Größe des ausführbaren Android-Codes (DEX) gegenüber 0.27.2 um 34,5 % reduziert. R8 kürzt auch interne Namen. Mit der zugehörigen Zuordnungsdatei können Entwickler die ursprünglichen Namen in Absturzberichten wiederherstellen.
- PianoLes ist in einem geschlossenen Test bei Google Play verfügbar. [Beim Test mitmachen](../#test)
- Du möchtest von der separat installierten APK zu Google Play wechseln? Erstelle über **Übungsdaten → Exportieren** eine Sicherung und prüfe, ob die JSON-Datei außerhalb der App gespeichert ist. Deinstalliere PianoLes erst dann und installiere die App über Google Play. Wähle die Sicherung unter **Übungsdaten → Datei zum Importieren auswählen** aus und tippe auf **Importieren**.
- Acht Lektionen Musik verstehen mit interaktiven Aufgaben zu Tonleitern, Intervallen, Tonarten und Akkorden bis hin zur Begleitung einer Melodie.
- Zehn weitere Lektionen zum Notenlesen, eine Offline-Übersicht und Details zu verdienten Abzeichen.
- Hinweise auf Musikzeichen in der Einführung und ersten Leselektion sowie eine einmalige Meldung über die weiteren Lektionen.
- Die Übersicht Musikzeichen ist während Übungen über das Menü und das Notensymbol neben der Lektionserklärung verfügbar.
