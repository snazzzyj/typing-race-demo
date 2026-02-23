# FUNCTIONAL REQUIREMENTS DOCUMENT
## Typing Race Platform
**Version:** 1.0
**Stack:** Next.js 13.5.4 · React 18.2 · TypeScript · Tailwind CSS · Redux Toolkit · Shadcn/ui
**Scope:** Solo, stateless, client-side web application

***

## 1. PROJECT OVERVIEW

A solo typing practice platform designed to improve typing speed and touch typing accuracy. Users complete fixed-length timed races against a curated set of real sentences, receive strict real-time feedback during the race, and see a performance breakdown immediately after. No accounts, no persistence, no multiplayer — pure focused practice.

***

## 2. USER STORIES

| ID | As a user I want to... | So that... |
| --- | --- | --- |
| US-01 | Start a typing race immediately without signing up | I can practice without friction |
| US-02 | See the text I need to type clearly displayed | I know exactly what to type |
| US-03 | See each character highlight as I type | I get instant feedback on correctness |
| US-04 | Be forced to correct errors before advancing | I build accurate typing habits |
| US-05 | See a countdown timer during the race | I know how much time remains |
| US-06 | See my WPM, accuracy, and problem keys after the race | I understand my performance |
| US-07 | Between races, provide an option to start a new race | I can keep practicing without friction |

***

## 3. FUNCTIONAL REQUIREMENTS

### 3.1 Race Initialization

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-01 | The app SHALL display a start screen with a "Start Race" button | Must Have |
| FR-02 | On race start, the app SHALL randomly select one sentence from the hardcoded content library | Must Have |
| FR-03 | The app SHALL display the full selected sentence before the user begins typing | Must Have |
| FR-04 | The race SHALL NOT begin until the user presses the first key | Must Have |
| FR-05 | A 30-second countdown timer SHALL start on the user's first keystroke | Must Have |

### 3.2 Race Mechanics

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-06 | The race SHALL end when the 30-second timer expires | Must Have |
| FR-07 | The race SHALL also end when the user successfully completes the full sentence before 30 seconds | Must Have |
| FR-08 | The user SHALL only be able to advance to the next character by typing the correct character | Must Have |
| FR-09 | If the user types an incorrect character, the current character SHALL be marked as an error and block progression | Must Have |
| FR-10 | The user SHALL be able to use Backspace to delete the last typed character and retry | Must Have |
| FR-11 | No other correction mechanism (word-skip, auto-correct) SHALL be available | Must Have |

### 3.3 Real-Time Typing Feedback

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-12 | Each character in the sentence SHALL be rendered as an individual element | Must Have |
| FR-13 | Untyped characters SHALL render in a neutral/default style | Must Have |
| FR-14 | Correctly typed characters SHALL render with a green highlight | Must Have |
| FR-15 | Incorrectly typed characters SHALL render with a red highlight | Must Have |
| FR-16 | The current character (cursor position) SHALL be visually distinguished (e.g. underline, border, or blinking cursor) | Must Have |
| FR-17 | Character states SHALL update synchronously on every keystroke with no perceptible delay | Must Have |

### 3.4 Timer Display

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-18 | The timer SHALL display remaining seconds counting down from 30 | Must Have |
| FR-19 | The timer SHALL be visible throughout the race | Must Have |
| FR-20 | The timer SHALL NOT be visible before the user's first keystroke | Should Have |
| FR-21 | When 5 seconds remain, the timer SHALL change to a warning color (e.g. red/amber) | Should Have |

### 3.5 Post-Race Results Screen

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-22 | On race end, the app SHALL immediately display a results screen | Must Have |
| FR-23 | The results screen SHALL display the user's WPM score | Must Have |
| FR-24 | WPM SHALL be calculated as: `(correctly typed characters / 5) / (elapsed time in minutes)` | Must Have |
| FR-25 | The results screen SHALL display the user's accuracy percentage | Must Have |
| FR-26 | Accuracy SHALL be calculated as: `(correct keystrokes / total keystrokes) × 100` | Must Have |
| FR-27 | The results screen SHALL display a character breakdown of keys the user struggled with | Must Have |
| FR-28 | A "struggled key" is defined as any character the user typed incorrectly at least once | Must Have |
| FR-29 | Struggled keys SHALL be displayed as a visual list or grid of highlighted characters | Must Have |
| FR-30 | The results screen SHALL include a "Race Again" button that resets the app to the start state | Must Have |

### 3.6 Content Library

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-31 | The app SHALL include a hardcoded library of at least 30 curated sentences | Must Have |
| FR-32 | Each sentence SHALL be between 40–60 words in length | Must Have |
| FR-33 | Sentences SHALL use natural English prose (quotes, literature, general knowledge) | Must Have |
| FR-34 | Sentences SHALL NOT contain code, markdown, special symbols, or non-standard punctuation | Must Have |
| FR-35 | Sentence selection SHALL be random with no immediate repeat of the previous sentence | Should Have |

***

## 4. NON-FUNCTIONAL REQUIREMENTS

| ID | Requirement |
| --- | --- |
| NFR-01 | The app SHALL be fully client-side with no backend, database, or external API calls |
| NFR-02 | The app SHALL function in all modern browsers (Chrome, Firefox, Safari, Edge — latest 2 versions) |
| NFR-03 | Keystroke-to-highlight response time SHALL be imperceptible (target < 16ms / 60fps) |
| NFR-04 | The app SHALL use semantic HTML elements for accessibility best practices |
| NFR-05 | The app SHALL be keyboard-navigable for all primary interactions |
| NFR-06 | Color contrast SHALL meet WCAG AA standards for all text and highlight states |
| NFR-07 | No user data SHALL be collected, stored, or transmitted |

***

## 5. APPLICATION STATE (Redux)

```typescript
interface RaceState {
  status: 'idle' | 'racing' | 'finished';
  sentence: string;                        // Current sentence
  typedChars: CharacterState[];            // Per-character state
  currentIndex: number;                    // Cursor position
  timeRemaining: number;                   // Seconds left (30 → 0)
  totalKeystrokes: number;                 // All keypresses
  correctKeystrokes: number;              // Correct keypresses only
  errorMap: Record<string, number>;        // char → error count
  startTime: number | null;               // Timestamp of first keystroke
  elapsedTime: number;                    // Seconds elapsed at race end
}

type CharacterStatus = 'untouched' | 'correct' | 'incorrect' | 'current';

interface CharacterState {
  char: string;
  status: CharacterStatus;
}
```

***

## 6. COMPONENT ARCHITECTURE

```javascript
app/
├── page.tsx                    # Root page — renders <RaceContainer />
│
components/
├── RaceContainer.tsx           # Top-level orchestrator, reads Redux status
├── StartScreen.tsx             # Idle state — "Start Race" CTA
├── RaceScreen.tsx              # Racing state — timer + text display
│   ├── TimerDisplay.tsx        # Countdown timer with warning state
│   └── TextDisplay.tsx         # Sentence renderer
│       └── CharacterTile.tsx   # Individual character with status styling
├── ResultsScreen.tsx           # Finished state — WPM, accuracy, keys
│   ├── StatCard.tsx            # Reusable WPM / accuracy display card
│   └── StruggledKeys.tsx       # Grid of problematic characters
│
store/
├── store.ts                    # Redux store configuration
├── raceSlice.ts                # Race state slice + reducers + actions
│
data/
└── sentences.ts                # Hardcoded sentence library (typed array)
```

***

## 7. CONTENT LIBRARY — 30 CURATED SENTENCES

```typescript
// data/sentences.ts
export const sentences: string[] = [
  "The quick brown fox jumps over the lazy dog, and the dog barely lifts its head to acknowledge the intrusion before drifting back to sleep in the warm afternoon sun.",
  "She opened the window and let the cool morning air fill the room, carrying with it the faint smell of rain on dry earth and the distant sound of birds.",
  "Learning to type without looking at the keyboard is one of those skills that feels impossible at first but becomes second nature with enough patience and daily practice.",
  "The old library at the end of the street had been there for over a hundred years, its stone walls worn smooth by decades of wind, rain, and curious hands.",
  "He wrote the letter three times before he was satisfied with the words, folding it carefully and placing it in an envelope he had been saving for just this moment.",
  "Every morning she would walk the same path through the park, watching the seasons change the trees from green to gold to bare and back to green again.",
  "The best way to learn something new is to start before you feel ready, make mistakes without shame, and keep going even when progress feels impossibly slow.",
  "A good book has the power to transport you somewhere else entirely, making the hours disappear and leaving you slightly disoriented when you finally look up from the page.",
  "The city was quieter than usual that morning, as if everyone had agreed without speaking to stay indoors and let the streets have a few hours of peace.",
  "He had always believed that small consistent efforts compounded over time into results that no single burst of motivation could ever match on its own.",
  "The kitchen smelled of coffee and toast, and for a moment she stood in the doorway just breathing it in before the day had a chance to begin.",
  "There is something deeply satisfying about finishing a task you have been putting off, as if a small weight you had forgotten you were carrying has finally been set down.",
  "The train moved through the countryside at a steady pace, passing fields and farmhouses and the occasional cluster of trees that broke the flat horizon.",
  "She had learned early that the most interesting people were rarely the loudest ones in the room, and that patience in conversation was its own kind of intelligence.",
  "The notebook was nearly full, its pages covered in a mix of ideas, half-finished sentences, and small drawings that made sense only to the person who had made them.",
  "He checked the time, then checked it again a minute later, as if watching the clock might somehow convince the afternoon to move at a more reasonable pace.",
  "The garden had been neglected for most of the summer, but there was still something beautiful about the way the weeds and wildflowers had taken over the old beds.",
  "Writing every day, even badly, even without direction, builds a habit of thought that eventually starts to produce something worth keeping if you give it enough time.",
  "The meeting had gone on for nearly two hours before anyone said the thing that everyone in the room had been thinking since the very beginning.",
  "She kept a list of things she wanted to do someday, adding to it regularly but rarely crossing anything off, which she had decided was perfectly fine for now.",
  "The fog rolled in from the coast just before sunset, softening the edges of everything and turning the familiar streets into something quieter and harder to recognize.",
  "He had read the same paragraph four times without absorbing a single word, his mind somewhere else entirely, circling a problem he could not quite name.",
  "The café was nearly empty at that hour, just a few people with laptops and the low sound of music that was easy enough to ignore if you needed to think.",
  "She finished the last line of the report, saved the file, and sat back in her chair with the particular satisfaction of having done something she had been dreading.",
  "The river moved slowly through the valley, wide and brown and unhurried, as if it had all the time in the world to reach wherever it was going.",
  "Good habits are built not through willpower alone but through the careful design of your environment, making the right choice the easy choice whenever possible.",
  "The photograph had been taken years before any of them knew what was coming, and looking at it now felt like reading the first page of a story you already knew the ending of.",
  "He packed only what he needed, which turned out to be much less than he had expected, and felt lighter for it before he had even left the house.",
  "The stars were unusually bright that night, and they sat outside long after they had run out of things to say, which was its own kind of conversation.",
  "She had always thought of patience not as waiting but as a way of moving through time with intention, trusting that the right moment would arrive if she kept showing up.",
];
```

***

## 8. KEY LOGIC SPECIFICATIONS

### WPM Calculation
```typescript
// Standard WPM formula — 1 word = 5 characters
const wpm = Math.round((correctKeystrokes / 5) / (elapsedSeconds / 60));
```

### Accuracy Calculation
```typescript
const accuracy = Math.round((correctKeystrokes / totalKeystrokes) * 100);
```

### Struggled Keys Logic
```typescript
// A key is "struggled" if it appears in errorMap with count >= 1
const struggledKeys = Object.entries(errorMap)
  .filter(([_, count]) => count > 0)
  .sort((a, b) => b[1] - a[1]); // Sort by most errors first
```

### Race End Trigger
```typescript
// Triggered by either condition:
const isComplete = currentIndex === sentence.length; // Sentence finished
const isTimedOut = timeRemaining === 0;              // Timer expired
```

***

## 9. OUT OF SCOPE (V1)

| Feature | Reason |
| --- | --- |
| User accounts & authentication | Explicitly excluded |
| Progress persistence (localStorage) | Explicitly excluded |
| Multiplayer / real-time racing | Explicitly excluded |
| Leaderboards | Explicitly excluded |
| Gamification (badges, streaks) | Explicitly excluded |
| Mobile / touch support | Out of scope for V1 |
| Custom text input | Explicitly excluded |
| Code snippet content | Explicitly excluded |
| Sound effects | Explicitly excluded |
| Backend / API | Not needed |

***

*FRD Version 1.0 — Ready for implementation. All open questions are non-blocking and can be resolved during development.*