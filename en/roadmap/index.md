---
title: "Roadmap | PianoLes"
lang: en
---

{% include page-heading.html title="Roadmap" section="roadmap" %}

## Available now

Version **0.26.1** includes ten beginner lessons on web and Android, from posture and your first melody to playing with both hands. Earn three lesson badges and include them and your lesson progress in backups. Review your score and summary after a playing exercise. Earn at least bronze (50%) to complete it. See the [available features](../features/).

## Prepared for a future release

- **Learning to read music.** Start with falling notes. In lesson 5, match written C, D and E to their keys and read the familiar melody from lesson 3 at your own pace. Practice F and G and a written rest in lesson 8 before sight-reading a short new melody.
- **Help with lesson checks.** After three unsuccessful completed attempts at the same check, get a specific hint. Open the recommended lesson step or try again.
- Lesson buttons show each exercise’s highest medal to the left of the checkmark position. The badge collection reveals each badge and its title when earned. Until then, it shows an empty slot. **Records and medals** shows only scores of 50% or higher.

## Outstanding plans

Priorities may change.

### Focused practice

- Choose the first and last bar to practise while keeping the selected hand mode.
- Loop a selected passage automatically.
- Check the microphone or MIDI connection before practice and see which notes PianoLes recognises.

### Personal guidance and new ways to practise

- Extend adaptive suggestions to more error patterns, practice phrases and hand modes.
- Offer a daily five-minute practice session with one goal and a short review.
- Reward measurable reductions in errors across comparable attempts.
- Reward other practice milestones, such as playing a catalog piece with both hands for the first time or reaching its original tempo.
- Review existing fingering suggestions for playability and teaching value, by practice part and hand.

### Further development

- Offer optional fingering for catalog pieces that still lack it, tailored to the practice part and hand mode.
- Offer an optional initial assessment of note accuracy, rhythm and two-hand coordination.
- Calibrate the playing level thresholds with real practice histories and different input methods.
- Optionally raise the tempo after several successful repeats, with a way to return to the previous tempo.
- Revisit mastered passages after a few days to see what the learner remembers.
- Practise neighbouring passages together, with attention to the transition.
- Turn recurring mistakes into short, focused exercises.
- Gradually reduce cues in familiar passages and let learners turn them back on.
- Offer separate exercises for sight-reading, rhythm, ear training, more scales and arpeggios.

### Android maintenance

The Android code for back navigation, window layout, accessibility and MIDI has been updated.

- Check behaviour on the oldest supported Android version and on a recent version.

### Platform expansion

- Create a version of PianoLes for iPhone and iPad (iOS and iPadOS).

### First Google Play release

The [privacy policy](../privacy/) is published and linked from the app. Store listing graphics are prepared. The signed Android App Bundle for 0.25.0 was built locally. The first Google Play release is still pending.

- Check current Play requirements and test a clean installation on Android 16 and the oldest supported version.
- Verify the upload key and Play App Signing in Play Console and plan the transition for existing APK users.
- Add or verify the privacy policy link in the store listing and finalise the store disclosures.
- Check music rights in the distribution countries and audit the release credits.
- Finalise the developer account, store listing and production access, and decide where and how to distribute the app.

## Version history

All versions recorded in the project history, including test and preparation builds. See the [available features](../features/).

| Version | Completed changes |
| --- | --- |
| 0.26.1 | Playing exercises show your score and summary before you return to Piano lessons. Lesson completion requires at least bronze (50%) in both Play along and Play on your own. Lessons 8 and 10 also require their skill checks. |
| 0.26.0 | Ten beginner lessons with keyboard exercises, listening examples and checks for sight-reading and playing with both hands. The three badges unlock in sequence. Piano lessons shows the highest badge and Practice data shows the whole collection. Backups include badges, completed lessons and saved lesson steps. |
| 0.25.0 | The diamond-shaped beat indicator and click track start together on beat one, even without a count-in. Visual aids can be toggled individually or together. Für Elise plays more slowly with the correct pickup. Backups include settings, tour progress and optionally imported music. The tour and Android APIs were updated. |
| 0.24.1 | Beginner and Easy use a ±150 ms on-time window for scoring and timing feedback. |
| 0.24.0 | Rebalanced difficulty, six original easy pieces, an optional metronome and cues to strike, hold and release notes. |
| 0.23.2 | Clearer playing-level reports in Practice Data. |
| 0.23.1 | Clearer fingering and improvements to timed microphone practice. |
| 0.23.0 | Playing-level estimates in Practice Data and optional fingering for selected practice parts. |
| 0.22.1 | Wider focused keys, scales placed on the corresponding side of wide keyboards and a larger landscape practice button. |
| 0.22.0 | Live USB MIDI practice on web and Android, redesigned settings and an expanded tour. |
| 0.21.1 | Beginner scales in C, G and F major with practice phrases and fingering. |
| 0.21.0 | Adaptive exercises for recurring difficult transitions, with a retest and adjustable tempo. |
| 0.20.0 | Practice Data gained progress charts for scores, activity and timing. |
| 0.19.4 | Offline activation was removed from both Android builds, and the app linked to the privacy policy. |
| 0.19.3 | Google Play preparation build with Android API 36, a separate Play build and tools for bundle signing and the privacy policy. |
| 0.19.2 | Completed play-in-time attempts count toward personal records. |
| 0.19.1 | Stable practice keys and a minimum keyboard range that adapts to screen width. |
| 0.19.0 | Five interface languages, localized practice phrases and menu improvements. The early iOS project was removed. |
| 0.18.3 | PianoLes-styled dialogs throughout the native Android app. |
| 0.18.2 | Personal practice records were included in backup and restore. |
| 0.18.1 | Practice Data dialogs were aligned on web and Android. |
| 0.18.0 | Local practice history on web and Android, with import and export. |
| 0.17.2 | Fading gold cues for upcoming notes on web and Android. |
| 0.17.1 | The Android tour adopted the web version’s styling. |
| 0.17.0 | Interactive first-run tour on web and Android. |
| 0.16.0 | Sheet music for the entire catalogue. |
| 0.15.0 | Sheet music for beginner pieces. |
| 0.14.1 | Refined piece selection and clearer note labels. |
| 0.14.0 | Long notes sound until their written release. Falling notes and the library were improved, including removal of imported music. |
| 0.13.0 | Persistent local music library with MIDI import and alphabetical sorting by difficulty. |
| 0.12.0 | Piece and phrase selection moved to the practice screen, with an expanded catalogue and clearer practice feedback. |
| 0.11.0 | Practice count-in, play-in-time mode and timing feedback. |
| 0.10.3 | Fixed Android transport and microphone icons. |
| 0.10.2 | Font Awesome control icons, with the original medal artwork retained. |
| 0.10.1 | Improved Android playback and volume controls. |
| 0.10.0 | Native Android lessons, plus scores, personal records and medals on web and Android. |
| 0.10.0-alpha.4 | Improved native keyboard feedback, screen rotation and retention of the selected practice mode. |
| 0.10.0-alpha.3 | The native Android lesson layout was aligned with the web interface. |
| 0.10.0-alpha.2 | Native Android migration with a shared catalogue, two-hand and full-score modes, and practice phrases. |
| 0.10.0-alpha | First native Android prototype for piano lessons. |
| 0.9.23 | Refactored lesson and audio code, more reliable microphone startup and automated integration tests. |
| 0.9.22 | Shorter activation codes, copyable registration details and a separate Android activation launcher. |
| 0.9.21 | Web code was split into modules and minified mobile bundles were built automatically. |
| 0.9.20 | Persistent offline activation for Android. |
| 0.9.19 | Play multiple on-screen keys simultaneously. |
| 0.9.18 | Playback controls centred in the landscape header. |
| 0.9.17 | Practice with on-screen keys and improved touch controls. |
| 0.9.16 | Improved audio playback and chord detection. |
| 0.9.15 | Adjustable tempo, practice phrases for nine beginner pieces and wider keys with keyboard focus. |
| 0.9.14 | Separate score files and space for the Android status bar. The blue key flash was removed. |
| 0.9.13 | Playable on-screen piano with mouse and touch, and a PianoLes launcher icon on Android. |
| 0.9.12 | Volume controls, mute buttons and saved settings. |
| 0.9.8 | Redesigned appearance and screen layout. |
| 0.9.7 | Added 31 classical pieces, an All Notes mode, improved accompaniment and optional note names. |
| 0.7 | First recorded version with 30 pieces, microphone practice, listening mode and WAV or MP3 import. Early Android and iOS apps shared the web interface. |
