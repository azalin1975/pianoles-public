---
title: "Feuille de route | PianoLes"
lang: fr
---

{% include page-heading.html title="Feuille de route" section="roadmap" %}

## Projets en cours

L’ordre des priorités peut évoluer.

### Accompagnement personnalisé et nouvelles façons de pratiquer

- Étendre les suggestions adaptatives à d’autres erreurs récurrentes, phrases musicales et configurations des mains.
- Enregistrer pour chaque essai les aides activées, comme le nom des notes ou les notes qui tombent, et ajouter des paliers de tempo de 60 % à 90 %.
- Proposer une séance quotidienne d’environ cinq minutes qui alterne passages déjà travaillés, difficiles et nouveaux, et se termine par un court bilan.
- Réduire les aides étape par étape dans les passages familiers, jusqu’à un essai sans aide, et permettre de réactiver les indications.
- Proposer de nouvelles leçons sur le rythme et la sonorité : doubles croches et triolets, mesure à 6/8, levée et syncope, pédale de droite et mise en valeur de la mélodie.
- Proposer deux leçons indépendantes pour mieux travailler : observer un morceau avant de jouer et suivre un plan de travail.
- Évaluer la facilité d’exécution et la valeur pédagogique des doigtés existants, par partie et par main.

### Approfondissement

- Proposer des doigtés facultatifs pour les morceaux du catalogue qui n’en ont pas encore, selon la partie travaillée et la configuration des mains.
- Proposer une évaluation initiale facultative de la précision des notes, du rythme et de la coordination à deux mains.
- Calibrer les seuils du niveau de jeu à partir de véritables historiques et de différents modes de saisie.
- Permettre au tempo d’augmenter automatiquement après plusieurs répétitions réussies, avec la possibilité de revenir au tempo précédent.
- Travailler ensemble des passages voisins en prêtant attention à la transition.
- Transformer les erreurs récurrentes en exercices courts et ciblés.
- Proposer des exercices de lecture à vue, de rythme, de formation de l’oreille, d’autres gammes et des arpèges.

### Maintenance Android

- Remplacer les composants Android obsolètes pour le bouton Retour, l’affichage, l’accessibilité et le MIDI.
- Vérifier le comportement sur la version minimale prise en charge et sur une version récente d’Android.
- Tester une nouvelle installation depuis Google Play.
- À chaque mise à jour, vérifier les exigences de Google Play, les déclarations de confidentialité, les droits musicaux et les crédits.

### Nouvelles plateformes

- Créer une version de PianoLes pour iPhone et iPad (iOS et iPadOS).

## Réalisé

- Voir avant de jouer, via **Menu → Vérifier l’entrée**, quelles notes PianoLes reconnaît par le microphone ou en USB-MIDI.
- Choisir la première et la dernière mesure dans chaque morceau du catalogue et répéter ce passage automatiquement, en conservant la configuration des mains.
- Dans PianoLes 0.27.3 pour Google Play, R8 a réduit la taille du code exécutable Android (DEX) de 34,5 % par rapport à la version 0.27.2. R8 raccourcit aussi les noms internes. Le fichier de correspondance permet aux développeurs de retrouver les noms d’origine dans les rapports de plantage.
- PianoLes est disponible dans un test fermé sur Google Play. [Participer au test](../#test)
- Tu passes de l’APK installé séparément à la version Google Play ? Crée une sauvegarde via **Données d’entraînement → Exporter** et vérifie que le fichier JSON est enregistré en dehors de l’application. Désinstalle ensuite PianoLes et réinstalle l’application depuis Google Play. Sélectionne la sauvegarde via **Données d’entraînement → Choisir un fichier à importer** et appuie sur **Importer**.
- Huit leçons pour comprendre la musique, avec des exercices interactifs sur les gammes, les intervalles, les tonalités et les accords, jusqu’à l’accompagnement d’une mélodie.
- Dix leçons supplémentaires de lecture, un mémo hors ligne et des détails pour les badges obtenus.
- Présentation du mémo dans la visite guidée et la première leçon de lecture, avec une annonce unique des nouvelles leçons.
- Le mémo de notation est disponible pendant les exercices depuis le menu et l’icône de note de musique à côté des explications.
