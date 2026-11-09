# Win Spirit Moments

React Native + TypeScript mobile app based on the supplied Win Spirit screens. All images are bundled under `src/iomhanna`; the app does not download images.

## Run

```sh
npm install
npm start
npm run ios
npm run android
```

Install iOS dependencies before the first native build:

```sh
bundle install
cd ios
bundle exec pod install
```

Use a Ruby version compatible with the repository Gemfile and Node 22.11 or newer. Open `ios/WinSpiritMoments.xcworkspace` to run from Xcode.

## Structure

- `src/navigation`: typed React Navigation tabs and nested stacks.
- `src/scailein`: splash, onboarding and all six sections.
- `src/components`: shared controls, cards, icons and theme.
- `src/data`: supplied event program, menus, offers and quiz scoring.
- `src/state`: versioned AsyncStorage persistence with serialized writes.
- `src/utils`: local date, countdown and currency helpers.

## Behavior

The local WebView loader runs for four seconds. Onboarding appears until completed or skipped. Booking dates and recommendations use the device's current local date and time. The original 12-event program repeats every 28 days through May 9, 2027, covering six months from November 9, 2026. Each occurrence has a stable identifier and independent seat bookings. Original November identifiers remain valid for existing bookings. The schedule is finite, not automatically rolled forward. These are locally configured dates, not a venue-verified live feed.

Reservations, orders, cart contents and checklist items persist on the device. No reservations, orders, occupied seats or completed checklist entries are seeded. The same A1–E8 hall layout is used for each event. Confirmed local reservations mark their seats occupied for that event.

The seven-day offer schedule applies to both the home cards and buffet checkout. Submitted local orders retain their original unit prices. The six-question matcher implements the supplied scoring, format and final-answer tie breakers, date tie breaker, and two-point threshold for a second recommendation. Events that have started are excluded.

## Service integration

There is no venue API in this project. Reservations are local records, not server-confirmed venue inventory. Orders are saved for showing to buffet staff and the UI explicitly states that they were not transmitted. Connecting live seat availability and order delivery requires a venue backend. There is no payment processing.

## Verification

```sh
npx tsc --noEmit
npm test -- --runInBand
npm run lint
```

Tests cover the supplied program, menu sizes, discounts, recommendation ranking and date filtering, persistence across provider remounts, serialized concurrent edits, and failed saves.

## Adaptive layout and motion

Cards use their measured container width, including safe-area and navigation space, to adapt continuously when a window resizes. Event lists use up to two columns, the buffet up to four, and reading cards up to three. Larger accessibility text reduces the column count. Event details and the finder intro use two panes when there is enough room. Short landscape windows can move navigation to the side; portrait and narrow windows retain bottom tabs. iOS uses the UIKit scene lifecycle with a scene-owned React Native window, supports both landscape orientations, and Android activities support resizing.

The seat map preserves at least 44-point seat targets and scrolls horizontally when necessary. Window changes do not reset form, quiz, cart or seat state. This is responsive window and safe-area support; there is no custom native hinge-angle detector.

Page entrances, tab and stack transitions, onboarding slides, button presses, seat selections and checklist progress are animated. The system Reduce Motion setting disables or simplifies these effects. Animations use React Native Animated without an additional animation dependency.

## Reading resources

The home page and related event pages include English-language external resources from the Herbie Hancock Institute of Jazz, the National Gallery of Art and The Moth. Links open in the system browser and display an error if opening fails. Cards use the app's existing local artwork, not remote thumbnails.
