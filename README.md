# Fishedex 🎣

Μια Electron εφαρμογή για αρχάριους (και μη) ψαράδες, με στόχο να καταγράφεις τα ψάρια
που πιάνεις στα ελληνικά νερά, να ξεκλειδώνεις είδη σαν Pokédex, να ανεβαίνεις level,
και να ντύνεις τον chibi χαρακτήρα σου.

## Πώς τρέχει

Χρειάζεσαι [Node.js](https://nodejs.org) (v18+) εγκατεστημένο.

```bash
npm install
npm run electron:dev
```

Αυτό ανοίγει την εφαρμογή σε ένα Electron παράθυρο με hot-reload.

## Build για διανομή (Windows/Mac/Linux εκτελέσιμο)

```bash
npm run electron:build
```

Το τελικό εκτελέσιμο θα βρεθεί στον φάκελο `release/`.

## Δομή project

```
src/
  data/fishData.js         → Η βάση με τα 32 ελληνικά είδη ψαριών (όνομα, σπανιότητα, ενδιαίτημα)
  context/GameContext.jsx  → Global state: προφίλ, catches, XP/level, chibi — persisted σε localStorage
  utils/leveling.js        → Formula για level/XP
  components/
    Onboarding.jsx          → Οθόνη "Hello Fisherman? What's your name?"
    Layout.jsx              → Sidebar navigation
    Fishedex.jsx            → Grid με όλα τα είδη (locked/unlocked)
    FishCard.jsx            → Κάρτα ενός είδους
    FishIcon.jsx             → Illustrated SVG σιλουέτες (13 διαφορετικά "shapes")
    FishDetailModal.jsx     → Λεπτομέρειες είδους + ιστορικό όλων των catches του
    CatchForm.jsx / CatchPage.jsx → Η φόρμα "Το έπιασα!"
    Profile.jsx              → Στατιστικά + προσαρμογή chibi
    ChibiAvatar.jsx           → 2D layered "paper doll" avatar
electron/
  main.cjs                 → Electron main process
  preload.cjs               → (κενό προς το παρόν, έτοιμο για μελλοντικά IPC)
```

## Τι είναι έτοιμο τώρα

- ✅ Onboarding αντί για login ("Hello Fisherman? / Start your Journey!")
- ✅ 32 πραγματικά είδη ελληνικών ψαριών με σπανιότητα (Κοινό → Θρυλικό) και ενδιαίτημα
- ✅ Fishedex grid με locked (σιλουέτα) / unlocked (χρωματιστό) states
- ✅ Φόρμα "Το έπιασα!" — φωτογραφία, βάρος, περιοχή, δόλωμα, περιγραφή
- ✅ Πολλαπλά catches ανά είδος, με πλήρες ιστορικό (φωτο, ημερομηνία, στατιστικά) στο modal κάθε ψαριού
- ✅ Leveling system με XP ανά σπανιότητα (πρώτη φορά = πλήρες XP + unlock, ξανά = μικρό XP)
- ✅ Level-up toast notification
- ✅ 2D chibi avatar στο προφίλ με προσαρμογή ρούχων, καπέλου, καλαμιού, χρώματος δέρματος
- ✅ Στατιστικά: συνολικά ψάρια, είδη, συνολικό βάρος, μεγαλύτερο ψάρι, breakdown ανά σπανιότητα
- ✅ Persist σε localStorage — τα δεδομένα μένουν μεταξύ επανεκκινήσεων

## Τι είναι placeholder / επόμενα βήματα

- **Φωτογραφίες ψαριών**: Αντί για πραγματικές φωτογραφίες (πνευματικά δικαιώματα), κάθε είδος έχει
  μια σχεδιασμένη SVG σιλουέτα χρωματισμένη ανά σπανιότητα. Οι φωτογραφίες που ανεβάζεις εσύ σε κάθε
  catch αποθηκεύονται κανονικά.
- **Login/cloud sync**: Αυτή τη στιγμή όλα είναι τοπικά (localStorage). Αν θες να συγχρονίζεις
  σε πολλές συσκευές/mobile αργότερα, θα χρειαστεί πραγματικό backend (π.χ. Supabase/Firebase) —
  πες μου όποτε θες να το προσθέσουμε.
- **Mobile**: Η δομή (React state, καθαρό component split) κάνει σχετικά εύκολο το πέρασμα σε
  React Native / Capacitor αργότερα.
